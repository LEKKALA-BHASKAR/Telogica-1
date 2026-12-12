"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { apiDelete, apiGet, apiPatch, apiPost, apiPut, apiUpload, refreshSite, toApiError } from "@/lib/api";
import { docSections, type DocSection } from "@/lib/investor-documents";
import { investorSectionsGroup } from "@/content/groups/investor-sections";
import { mergeContent } from "@/content/engine";
import { ErrorNote, Loading } from "@/components/commerce/Bits";
import { FilePdf, Plus, Trash, Warning, Check, ArrowUpRight, Pencil, ChevronDown } from "@/components/Icons";
import { ImageLinkField } from "@/components/admin/ImageFields";
import { documentHref } from "@/lib/investor-documents";
import { imageLinkProblem } from "@/lib/images";

interface AdminDoc {
  _id: string;
  title: string;
  section: string;
  period?: string;
  file?: string;
  url?: string;
  cover?: string;
  date?: string;
  order: number;
  isPublished: boolean;
  fileMissing?: boolean;
}

interface Draft {
  title: string;
  section: string;
  period: string;
  file: string;
  url: string;
  cover: string;
  date: string;
}

const BLANK: Draft = {
  title: "",
  section: docSections[0].key,
  period: "",
  file: "",
  url: "",
  cover: "",
  date: "",
};

const toDraft = (d: AdminDoc): Draft => ({
  title: d.title,
  section: d.section,
  period: d.period ?? "",
  file: d.file ?? "",
  url: d.url ?? "",
  cover: d.cover ?? "",
  date: d.date ? d.date.slice(0, 10) : "",
});

export default function AdminDocumentsPage() {
  const [items, setItems] = useState<AdminDoc[]>([]);
  const [unregistered, setUnregistered] = useState<string[]>([]);
  const [writable, setWritable] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState({ ...BLANK });
  const [busy, setBusy] = useState(false);
  /** Set while an existing document is loaded into the form. */
  const [editingId, setEditingId] = useState<string | null>(null);
  /** Sections as edited in Admin → Content → Investor document sections. */
  const [sections, setSections] = useState<DocSection[]>(investorSectionsGroup.defaults.sections);
  const [newSection, setNewSection] = useState({ label: "", blurb: "", layout: "list" });
  const fileInput = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [docs, cap, sectionOverride] = await Promise.all([
        apiGet<{ items: AdminDoc[]; unregisteredFiles: string[] }>("/admin/content/documents"),
        apiGet<{ writable: boolean }>("/admin/content/documents/upload-capability"),
        apiGet<Record<string, unknown>>(`/content/${investorSectionsGroup.key}`),
      ]);
      setSections(
        mergeContent(investorSectionsGroup.defaults, sectionOverride).sections.filter((s) => s.key)
      );
      setItems(docs.items);
      setUnregistered(docs.unregisteredFiles);
      setWritable(cap.writable);
      setError(null);
    } catch (err) {
      setError(toApiError(err).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function upload(file: File) {
    setBusy(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await apiUpload<{ file: string }>("/admin/content/documents/upload", form);
      // Pre-fill the form so the upload flows straight into a registration.
      setDraft((d) => ({
        ...d,
        file: res.file,
        title: d.title || res.file.replace(/\.pdf$/i, "").replace(/[_-]+/g, " "),
      }));
      toast.success(`${res.file} saved — commit it to publish`);
      await Promise.all([load(), refreshSite()]);
    } catch (err) {
      toast.error(toApiError(err).message);
    } finally {
      setBusy(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  async function save() {
    setBusy(true);
    try {
      const body = {
        ...draft,
        date: draft.date || undefined,
        file: draft.file || undefined,
        url: draft.url.trim() || undefined,
        cover: draft.cover.trim(),
      };
      if (editingId) {
        await apiPatch(`/admin/content/documents/${editingId}`, body);
        toast.success("Document updated");
      } else {
        await apiPost("/admin/content/documents", body);
        toast.success("Document published");
      }
      setDraft({ ...BLANK });
      setEditingId(null);
      await Promise.all([load(), refreshSite()]);
    } catch (err) {
      toast.error(toApiError(err).message);
    } finally {
      setBusy(false);
    }
  }

  function startEdit(doc: AdminDoc) {
    setEditingId(doc._id);
    setDraft(toDraft(doc));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** Swaps a document with its neighbour within the section and saves the order. */
  async function move(section: string, index: number, by: -1 | 1) {
    const rows = items.filter((d) => d.section === section);
    const j = index + by;
    if (j < 0 || j >= rows.length) return;
    [rows[index], rows[j]] = [rows[j], rows[index]];
    try {
      await apiPost("/admin/content/documents/reorder", { ids: rows.map((d) => d._id) });
      await Promise.all([load(), refreshSite()]);
    } catch (err) {
      toast.error(toApiError(err).message);
    }
  }

  async function togglePublished(doc: AdminDoc) {
    try {
      await apiPatch(`/admin/content/documents/${doc._id}`, { isPublished: !doc.isPublished });
      await Promise.all([load(), refreshSite()]);
    } catch (err) {
      toast.error(toApiError(err).message);
    }
  }

  async function remove(doc: AdminDoc) {
    if (!confirm(`Remove "${doc.title}" from the website? The PDF itself is kept.`)) return;
    try {
      await apiDelete(`/admin/content/documents/${doc._id}`);
      toast.success("Removed from the website");
      await Promise.all([load(), refreshSite()]);
    } catch (err) {
      toast.error(toApiError(err).message);
    }
  }

  /** Appends a section heading to the investor library and saves it to the site content. */
  async function addSection() {
    const label = newSection.label.trim();
    const key = label
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    if (!key) {
      toast.error("Enter a name for the section");
      return;
    }
    if (sections.some((s) => s.key === key)) {
      toast.error("A section with this name already exists");
      return;
    }
    setBusy(true);
    try {
      const next = [...sections, { key, label, blurb: newSection.blurb.trim(), layout: newSection.layout }];
      await apiPut(`/admin/content/${encodeURIComponent(investorSectionsGroup.key)}`, {
        value: { sections: next },
      });
      await refreshSite();
      setSections(next);
      setNewSection({ label: "", blurb: "", layout: "list" });
      toast.success(`Added "${label}"`);
    } catch (err) {
      toast.error(toApiError(err).message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Loading />;

  return (
    <div>
      <h2 className="font-display text-xl font-bold text-white">Investor documents</h2>
      <p className="mt-1 max-w-2xl text-sm text-fog">
        Publish, edit, reorder and withdraw filings without a deploy. The simplest way to add a
        PDF is to paste its public Google Drive link; uploading works too where the server keeps
        its files.
      </p>

      {error && <ErrorNote message={error} />}

      {/* Where the PDF binary has to come from, on this host. */}
      <div className="mt-6 rounded-2xl border border-line bg-base-800 p-5">
        <h3 className="text-sm font-semibold text-white">Upload a PDF (optional)</h3>
        {writable ? (
          <>
            <p className="mt-1 text-xs text-fog-dim">
              This server can write to the documents folder. Upload here, then commit the
              file to git so it survives the next deploy.
            </p>
            <input
              ref={fileInput}
              type="file"
              accept="application/pdf"
              disabled={busy}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void upload(f);
              }}
              className="mt-3 block w-full text-xs text-fog file:mr-3 file:rounded-full file:border-0 file:bg-teal file:px-4 file:py-2 file:text-xs file:font-semibold file:text-black"
            />
          </>
        ) : (
          <p className="mt-1 flex items-start gap-2 text-xs text-amber-400">
            <Warning className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              This server cannot keep uploaded files. Put the PDF in Google Drive, share it as
              &ldquo;Anyone with the link&rdquo;, and paste the link in the form below.
            </span>
          </p>
        )}

        {unregistered.length > 0 && (
          <div className="mt-4 border-t border-line/60 pt-4">
            <p className="text-xs font-semibold text-fog-bright">
              PDFs in the folder that nothing links to yet
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {unregistered.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, file: f }))}
                  className="rounded-full border border-line bg-base-900 px-3 py-1 text-[11px] text-fog hover:border-teal/50 hover:text-white"
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Registration form */}
      <div className="mt-4 rounded-2xl border border-line bg-base-800 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-white">
            {editingId ? "Edit document" : "Publish a document"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setDraft({ ...BLANK });
              }}
              className="text-xs font-semibold text-fog hover:text-white"
            >
              Cancel editing
            </button>
          )}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Input
            label="Title"
            value={draft.title}
            onChange={(v) => setDraft((d) => ({ ...d, title: v }))}
            placeholder="31st AGM Proceedings"
          />
          <div>
            <label className="text-xs font-semibold text-white">Section</label>
            <select
              value={draft.section}
              onChange={(e) => setDraft((d) => ({ ...d, section: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-line bg-base-900 px-4 py-2.5 text-sm text-white outline-none focus:border-teal"
            >
              {sections.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <Input
            label="Period"
            value={draft.period}
            onChange={(v) => setDraft((d) => ({ ...d, period: v }))}
            placeholder="FY 2025-26"
          />
          <Input
            label="Date"
            type="date"
            value={draft.date}
            onChange={(v) => setDraft((d) => ({ ...d, date: v }))}
          />
          <Input
            label="Google Drive link to the PDF"
            value={draft.url}
            onChange={(v) => setDraft((d) => ({ ...d, url: v }))}
            placeholder="https://drive.google.com/file/d/…/view?usp=sharing"
            help={
              imageLinkProblem(draft.url) ??
              "Share → General access: Anyone with the link → Copy link. A BSE filing link also works."
            }
          />
          <Input
            label="…or uploaded PDF filename"
            value={draft.file}
            onChange={(v) => setDraft((d) => ({ ...d, file: v }))}
            placeholder="AnnualReport_2025-2026.pdf"
            help="Filled in automatically after an upload. Leave blank when using a link."
          />
        </div>
        <div className="mt-4">
          <label className="text-xs font-semibold text-white">Cover image (annual reports)</label>
          <div className="mt-1.5">
            <ImageLinkField
              id="doc-cover"
              value={draft.cover}
              onChange={(v) => setDraft((d) => ({ ...d, cover: v }))}
            />
          </div>
          <p className="mt-1 text-[11px] text-fog-dim">
            Optional. Leave blank and the first page of a Drive PDF is used, or a styled cover
            with the year.
          </p>
        </div>
        <button
          type="button"
          onClick={save}
          disabled={busy || !draft.title || (!draft.file && !draft.url.trim())}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-black hover:opacity-90 disabled:opacity-40"
        >
          {editingId ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {editingId ? "Save changes" : "Publish"}
        </button>
      </div>

      {/* New section headings for the investor library */}
      <div className="mt-6 rounded-2xl border border-line bg-base-800 p-5">
        <h3 className="text-sm font-semibold text-white">Add a section heading</h3>
        <p className="mt-1 text-xs text-fog-dim">
          Creates a new library on /investors/documents. Then pick it under “Section” when
          publishing a document. Rename, reorder or remove sections in Content → Investor
          document sections.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input
            value={newSection.label}
            onChange={(e) => setNewSection((v) => ({ ...v, label: e.target.value }))}
            placeholder="Heading, e.g. Postal Ballot"
            className="rounded-xl border border-line bg-base-900 px-3 py-2 text-sm text-white"
          />
          <select
            value={newSection.layout}
            onChange={(e) => setNewSection((v) => ({ ...v, layout: e.target.value }))}
            className="rounded-xl border border-line bg-base-900 px-3 py-2 text-sm text-white"
          >
            <option value="list">List — one row per document</option>
            <option value="cards">Cards — cover, year, View and Download</option>
          </select>
          <textarea
            value={newSection.blurb}
            onChange={(e) => setNewSection((v) => ({ ...v, blurb: e.target.value }))}
            placeholder="Short description (optional)"
            rows={2}
            className="rounded-xl border border-line bg-base-900 px-3 py-2 text-sm text-white sm:col-span-2"
          />
        </div>
        <button
          type="button"
          onClick={addSection}
          disabled={busy || !newSection.label.trim()}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-teal px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          <Plus className="h-4 w-4" /> Add section
        </button>
      </div>

      {/* Published list, grouped by section */}
      <div className="mt-8 space-y-8">
        {[
          ...sections,
          // Documents filed under a section that has since been renamed or removed.
          ...Array.from(new Set(items.map((d) => d.section)))
            .filter((key) => !sections.some((s) => s.key === key))
            .map((key) => ({ key, label: `${key} (section no longer exists)`, blurb: "" })),
        ].map((section) => {
          const rows = items.filter((d) => d.section === section.key);
          if (!rows.length) return null;
          return (
            <section key={section.key}>
              <h3 className="border-b border-line pb-2 text-sm font-semibold text-white">
                {section.label}
                <span className="ml-2 text-xs font-normal text-fog-dim">{rows.length}</span>
              </h3>
              <ul className="mt-3 space-y-2">
                {rows.map((doc, index) => (
                  <li
                    key={doc._id}
                    className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-base-800 px-4 py-3"
                  >
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        doc.fileMissing
                          ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                          : "border-[#E03C31]/30 bg-[#E03C31]/10 text-[#E8544A]"
                      }`}
                    >
                      {doc.fileMissing ? (
                        <Warning className="h-4 w-4" />
                      ) : (
                        <FilePdf className="h-5 w-5" />
                      )}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-white">
                        {doc.title}
                        {doc.period && <span className="text-fog-bright"> · {doc.period}</span>}
                      </span>
                      <span className="mt-0.5 block text-xs text-fog-dim">
                        {doc.fileMissing ? (
                          <span className="text-amber-400">
                            {doc.file} is missing on the server — paste a Drive link instead
                          </span>
                        ) : (
                          doc.file || doc.url
                        )}
                      </span>
                    </span>

                    {!doc.isPublished && (
                      <span className="rounded-full bg-base-700 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-fog-dim">
                        Hidden
                      </span>
                    )}

                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => move(section.key, index, -1)}
                        disabled={index === 0}
                        aria-label="Move up"
                        className="rounded-full border border-line p-1.5 text-fog hover:text-white disabled:opacity-30"
                      >
                        <ChevronDown className="h-3.5 w-3.5 rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={() => move(section.key, index, 1)}
                        disabled={index === rows.length - 1}
                        aria-label="Move down"
                        className="rounded-full border border-line p-1.5 text-fog hover:text-white disabled:opacity-30"
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => startEdit(doc)}
                      className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-fog hover:border-teal/50 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePublished(doc)}
                      className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-fog hover:border-teal/50 hover:text-white"
                    >
                      {doc.isPublished ? "Hide" : "Publish"}
                    </button>
                    {(doc.file || doc.url) && (
                      <a
                        href={documentHref(doc) ?? "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-line p-1.5 text-fog hover:border-teal/50 hover:text-white"
                        aria-label={`Open ${doc.title}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => remove(doc)}
                      className="rounded-full border border-line p-1.5 text-fog hover:border-red-500/50 hover:text-red-400"
                      aria-label={`Remove ${doc.title}`}
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        {!items.length && (
          <p className="rounded-2xl border border-dashed border-line px-6 py-12 text-center text-sm text-fog-dim">
            No documents registered yet. Documents committed to the repository still show on
            the site — this panel takes over once you publish the first one here.
          </p>
        )}
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
  help,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  help?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-white">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-line bg-base-900 px-4 py-2.5 text-sm text-white outline-none focus:border-teal"
      />
      {help && <p className="mt-1 text-[11px] text-fog-dim">{help}</p>}
    </div>
  );
}

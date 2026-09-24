import { Router } from "express";
import * as content from "../controllers/contentController";
import { protect, restrictTo } from "../middleware/auth";
import { uploadPdf } from "../middleware/upload";
import { validate } from "../middleware/validate";
import { objectIdParam } from "../validators/common";
import {
  contentBody,
  contentKeyParam,
  investorDocBody,
  investorDocPatch,
  reorderBody,
} from "../validators/content";

const router = Router();

/* Public — the website reads these while rendering. */
router.get("/", content.getAllContent);
router.get("/documents", content.listPublicDocs);
router.get("/:key", validate({ params: contentKeyParam }), content.getContent);

/* Everything past here is the admin panel. */
const admin = Router();
admin.use(protect, restrictTo("admin"));

admin.get("/documents", content.adminListDocs);
admin.get("/documents/upload-capability", content.uploadCapability);
admin.post("/documents", validate({ body: investorDocBody }), content.createDoc);
admin.post("/documents/reorder", validate({ body: reorderBody }), content.reorderDocs);
admin.post("/documents/upload", uploadPdf.single("file"), content.uploadDoc);
admin.patch(
  "/documents/:id",
  validate({ params: objectIdParam, body: investorDocPatch }),
  content.updateDoc
);
admin.delete("/documents/:id", validate({ params: objectIdParam }), content.deleteDoc);

admin.post("/bse/refresh", content.refreshBse);

admin.put("/:key", validate({ params: contentKeyParam, body: contentBody }), content.putContent);
admin.delete("/:key", validate({ params: contentKeyParam }), content.deleteContent);

export { admin as adminContentRoutes };
export default router;

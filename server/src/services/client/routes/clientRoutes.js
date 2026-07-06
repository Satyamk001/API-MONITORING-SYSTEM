import express from "express";
import clientDependencies from "../Dependencies/dependencies.js"
import authenticate from "../../../shared/middlewares/authenticate.js"
import validate from "../../../shared/middlewares/validate.js"
import { 
    createClientSchema, 
    updateClientSchema, 
    createClientUserSchema, 
    updateClientUserSchema, 
    createApiKeySchema, 
    updateClientSettingsSchema 
} from "../validation/clientValidation.js"

// Create a new router instance
const router = express.Router();

// Destructure the clientController from the dependencies
const { clientController } = clientDependencies.controller

// Apply authentication middleware to all routes in this router
router.use(authenticate);

// --- Organizations / Clients ---
router.get("/admin/clients", (req, res, next) => clientController.getClients(req, res, next))
router.get("/admin/clients/:clientId", (req, res, next) => clientController.getClientById(req, res, next))
router.post("/admin/clients/onboard", validate(createClientSchema), (req, res, next) => clientController.createClient(req, res, next))
router.put("/admin/clients/:clientId", validate(updateClientSchema), (req, res, next) => clientController.updateClient(req, res, next))
router.delete("/admin/clients/:clientId", (req, res, next) => clientController.deleteClient(req, res, next))
router.put("/admin/clients/:clientId/settings", validate(updateClientSettingsSchema), (req, res, next) => clientController.updateClientSettings(req, res, next))

// --- Client Users ---
router.get("/admin/clients/:clientId/users", (req, res, next) => clientController.getClientUsers(req, res, next))
router.post("/admin/clients/:clientId/users", validate(createClientUserSchema), (req, res, next) => clientController.createClientUser(req, res, next))
router.put("/admin/clients/:clientId/users/:userId", validate(updateClientUserSchema), (req, res, next) => clientController.updateClientUser(req, res, next))
router.delete("/admin/clients/:clientId/users/:userId", (req, res, next) => clientController.deactivateClientUser(req, res, next))

// --- API Keys ---
router.get("/admin/clients/:clientId/api/keys", (req, res, next) => clientController.getClientApiKeys(req, res, next))
router.post("/admin/clients/:clientId/api/keys", validate(createApiKeySchema), (req, res, next) => clientController.createApiKey(req, res, next))
router.delete("/admin/clients/:clientId/api/keys/:keyId", (req, res, next) => clientController.revokeApiKey(req, res, next))
router.post("/admin/clients/:clientId/api/keys/:keyId/rotate", (req, res, next) => clientController.rotateApiKey(req, res, next))

export default router;
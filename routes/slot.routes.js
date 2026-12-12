import express from 'express';

import {
    getAllSlots,
    reserveSlot
} from '../controllers/slot.controller.js';

import { withAuth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get("/", withAuth, getAllSlots);
router.post("/:id/reserve", withAuth, reserveSlot);

export default router;
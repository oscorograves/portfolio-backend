import express from 'express';
import { getCaseStudies, getCaseStudyById } from '../controllers/caseStudiesController.js';

const router = express.Router();

// GET /api/case-studies - Get all case studies
router.get('/', getCaseStudies);

// GET /api/case-studies/:id - Get a specific case study
router.get('/:id', getCaseStudyById);

export default router;

import { Router } from 'express';
import videoController from '../controllers/videoController.js';


const router = Router();


router.post('/summary', videoController.getVideoSummary);
router.post('/quizzes', videoController.generateQuizzes);
router.post('/flashcards', videoController.createFlashcards);

export default router;
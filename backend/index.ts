import { router, json, error, db } from '@appdeploy/sdk';

type ProgressRecord = {
  completedLessonIds: string[];
  quizScores: number[];
  updatedAt: string;
};

function validStudentId(id: string) {
  return /^[a-f0-9]{32}$/.test(id);
}

export const handler = router({
  'GET /api/progress/:id': [
    async ({ params }) => {
      const id = params.id;
      if (!validStudentId(id)) return error('Invalid learner identifier.', 400);
      try {
        const [record] = await db.get<ProgressRecord>('learning_progress', [
          id,
        ]);
        return json(record || { completedLessonIds: [], quizScores: [] });
      } catch (err) {
        console.error('Could not read learner progress.', err);
        return error('Progress is temporarily unavailable.', 503);
      }
    },
  ],
  'PUT /api/progress/:id': [
    async ({ params, body }) => {
      const id = params.id;
      if (!validStudentId(id)) return error('Invalid learner identifier.', 400);
      const input = body as Partial<ProgressRecord>;
      if (
        !Array.isArray(input.completedLessonIds) ||
        !Array.isArray(input.quizScores)
      ) {
        return error('Progress data is incomplete.', 400);
      }
      if (
        input.completedLessonIds.length > 100 ||
        input.quizScores.length > 100
      ) {
        return error('Progress limit exceeded.', 400);
      }
      if (
        !input.completedLessonIds.every(
          x => typeof x === 'string' && /^[a-z]+-[0-9]+$/.test(x)
        )
      ) {
        return error('Invalid lesson progress.', 400);
      }
      if (
        !input.quizScores.every(x => Number.isInteger(x) && x >= 0 && x <= 4)
      ) {
        return error('Invalid quiz score.', 400);
      }
      const record: ProgressRecord = {
        completedLessonIds: [...new Set(input.completedLessonIds)],
        quizScores: input.quizScores,
        updatedAt: new Date().toISOString(),
      };
      try {
        const [savedId] = await db.add('learning_progress', [
          { id, ...record },
        ]);
        if (savedId) return json({ saved: true, id: savedId, ...record });
        const [updated] = await db.tx.update('learning_progress', [
          { id, record },
        ]);
        if (!updated) return error('Progress could not be saved.', 503);
        return json({ saved: true, id, ...record });
      } catch (err) {
        console.error('Could not save learner progress.', err);
        return error('Progress could not be saved right now.', 503);
      }
    },
  ],
});

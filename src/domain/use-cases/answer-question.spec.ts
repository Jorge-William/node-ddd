import { test, expect } from 'vitest'
import { AnswerQuestionUseCase } from './answer-question.js'
import type { AnswerRepository } from '../repositories/answers-repository.js'
import type { Answer } from '../entities/answer.js'

const fakeAnswersRepository: AnswerRepository = {
  create: async (answer: Answer) => {
    return
  }
}

test('create an answer', async () => {
  const answerQuestion = new AnswerQuestionUseCase(fakeAnswersRepository)

  const answer = await answerQuestion.execute({
    questionId: '1',
    instructorId: '1',
    content: 'Nova resposta'
  })

  expect(answer.cotent).toEqual('Nova resposta')
})
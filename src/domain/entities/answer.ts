import { Entity } from '../../core/entities/entity.js'

interface AnswerProps {
  content: string
  authorId: string
  questionId: string
}

export class Answer extends Entity<AnswerProps> {
  get cotent() {
    return this.props.content
  }
}
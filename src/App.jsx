import { useOptimistic, useState } from 'react'
import { CommentForm } from './components'
import styles from './app.module.css'

export const App = ({ initialComments = [] }) => {
	// Базовое состояние (подтвержденные данные)
	const [comments, setComments] = useState(initialComments)

	// Оптимистичное состояние
	const [optimisticComments, addOptimisticComment] = useOptimistic(
		comments,
		(currentComments, newCommentText) => [
			...currentComments,
			{
				// Это создаст уникальную строку типа "f47ac10b-58cc-..."
				id: crypto.randomUUID(),
				text: newCommentText,
				isSending: true,
			},
		],
	)
	// Функция для добавления реального комментария после успеха
	const addRealComment = (newComment) => {
		setComments((prev) => {
			// Проверяем, нет ли уже комментария с таким ID (на случай двойного вызова)
			if (prev.some((c) => c.id === newComment.id)) {
				return prev
			}
			return [...prev, newComment]
		})
	}

	const handleOptimisticUpdate = (text) => {
		addOptimisticComment(text)
	}

	return (
		<div className={styles.app}>
			<h3>Комментарии ({optimisticComments.length})</h3>

			<ul>
				{optimisticComments.map((comment) => (
					<li
						key={comment.id}
						style={{ opacity: comment.isSending ? 0.5 : 1 }}
					>
						{comment.text}
						{comment.isSending && <small> (отправка...)</small>}
					</li>
				))}
			</ul>

			<CommentForm
				onOptimisticAdd={handleOptimisticUpdate}
				onSuccess={addRealComment}
			/>
		</div>
	)
}

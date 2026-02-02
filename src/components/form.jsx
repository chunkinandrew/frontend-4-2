import { useActionState, useRef, useEffect } from 'react'
import { addCommentAction } from './actions'

export const CommentForm = ({ onOptimisticAdd, onSuccess }) => {
	const formRef = useRef(null)

	const [state, formAction, isPending] = useActionState(addCommentAction, {
		error: null,
		success: false,
	})

	useEffect(() => {
		if (state.success && state.newComment) {
			onSuccess(state.newComment)
			formRef.current?.reset()
		}
	}, [state.success, state.newComment])

	const handleSubmit = (formData) => {
		const text = formData.get('comment')
		if (!text) return

		// 1. Вызываем функцию из пропсов для оптимистичного обновления UI
		onOptimisticAdd(text)

		// 2. Запускаем само асинхронное действие (formAction)
		formAction(formData)
	}

	return (
		<form ref={formRef} action={handleSubmit}>
			<textarea
				name="comment"
				placeholder="Ваш комментарий..."
				disabled={isPending}
				required
			/>
			<button type="submit" disabled={isPending}>
				{isPending ? 'Отправка...' : 'Отправить'}
			</button>

			{state.error && <p style={{ color: 'red' }}>{state.error}</p>}
		</form>
	)
}

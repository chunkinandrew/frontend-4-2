export async function addCommentAction(prevState, formData) {
	const commentText = formData.get('comment')

	// Имитация задержки сети
	await new Promise((resolve) => setTimeout(resolve, 1000))

	// Имитация ошибки для проверки отката (раскомментируйте для теста):
	// throw new Error('Ошибка сервера');

	if (!commentText || commentText.trim().length === 0) {
		return { error: 'Текст комментария пуст', success: false }
	}

	return {
		newComment: { id: crypto.randomUUID(), text: commentText },
		error: null,
		success: true,
	}
}

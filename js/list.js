const $ = (selector, root = document) => root.querySelector(selector);

const list = $('.case-list');
const template = $('template');

data.forEach(({ title, path }) => {
	const item = template.content.cloneNode(true);
	const link = $('.case-link', item);

	link.href = path;
	$('.case-title', item).textContent = title;
	$('.case-path', item).textContent = path;

	list.append(item);
});
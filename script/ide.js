window.addEventListener('load', function() {
	const ides = document.getElementsByClassName('ide');
	for(const ide of ides) {
		const items = ide.getElementsByClassName('item');
		const files = [];
		const fileNames = [];
		for(const item of items) {
			let href = item.getAttribute('href');
			let hashIndex = href.indexOf('#');
			let id = hashIndex != -1 ? (hashIndex != href.length - 1 ? href.substring(hashIndex + 1) : href.substring(0, hashIndex)) : href;
			let block = document.getElementById(id);
			if(block) {
				if(!block.classList.contains('show')) {
					block.style.display = 'none';
				}
				if(item.classList.contains('current')) {
					block.style.display = 'block';
				}
				if(item.classList.contains('file')) {
					files.push(block);
					fileNames.push(item);
					item.addEventListener('click', (event) => {
						if(block.style.display === 'none') {
							for(const fileName of fileNames) {
								fileName.classList.remove('current');
							}
							item.classList.add('current');
							for(const file of files) {
								file.style.display = 'none';
							}
							block.style.display = 'block';
						}
						event.preventDefault();
					});
				} else {
					const button = document.createElement('span');
					button.appendChild(document.createTextNode(block.style.display === 'none' ? '\u23F5' : '\u23F7'));
					item.insertBefore(button, item.firstChild);
					item.addEventListener('click', (event) => {
						if(block.style.display === 'none') {
							block.style.display = 'block';
							item.firstChild.innerText = '\u23F7';
						} else {
							block.style.display = 'none';
							item.firstChild.innerText = '\u23F5';
						}
						event.preventDefault();
					});
				}
			}
		}
	}
});
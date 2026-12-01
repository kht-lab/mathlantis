function exportHtmlToDrive() {
  const names = [
    'Assets',
    'Avatars',
    'Frames',
    'Scenery',
    'index',
    's3ch4',
    's4ch2',
    's4ch3',
    's4ch4',
    's4ch5',
    's5ch2',
    's5ch6',
    'shell',
    'teacher'
  ];

  const parent = DriveApp.getFolderById('12PkjTTZjwjOVL-VI5UH01XoqKBxoKjwj');
  const folders = parent.getFoldersByName('src');
  const out = folders.hasNext() ? folders.next() : parent.createFolder('src');

  names.forEach(name => {
    const content = HtmlService.createHtmlOutputFromFile(name).getContent();
    const files = out.getFilesByName(name + '.html');
    if (files.hasNext()) {
      files.next().setContent(content);
    } else {
      out.createFile(name + '.html', content, MimeType.HTML);
    }
  });
}

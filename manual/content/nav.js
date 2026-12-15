/* Sidebar order. [group title, [[page id, page title], ...]] — each id has a file content/<id>.js */
window.NAV=[
['Start here',[['introduction','Introduction'],['getting-started','Getting Started'],['interface','Interface Overview']]],
['Takure Animate',[['animate','Takure Animate'],['drawing-tools','Drawing Tools'],['brushes','Brushes and Brush Settings'],['selection','Selection and Transformation'],['frames','Frames and Animation'],['layers','Layers'],['advanced','Advanced Animation Features']]],
['Takure Movie Maker',[['movie-maker','Takure Movie Maker'],['timeline','Timeline and Scene Management'],['audio-video','Audio and Video Editing']]],
['Files and controls',[['exporting','Exporting and File Management'],['shortcuts','Keyboard Shortcuts'],['touch','Touchscreen Controls']]],
['Learn and get help',[['tutorials','Tutorials'],['troubleshooting','Troubleshooting'],['faq','Frequently Asked Questions'],['glossary','Glossary']]]
];
window.PAGES={};
window.page=(id,summary,html)=>{PAGES[id]={summary,html}};

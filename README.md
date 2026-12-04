# FreeStar

A free, frontend-only EAMCET study site. Open `index.html` in a browser to use it. No build step, server, framework, or account is required.

## Add your books, PDFs, videos, and practice links

Open `data.js` in a text editor. Add a full `https://...` URL between the quotes for the resource you want to share. The label beside the URL is the name students will see.

```js
{ name: 'My free algebra lessons', url: 'https://example.com/algebra' }
```

Each subject topic has four fields: `video`, `pdf`, `revision`, and `test`. Add one link to each field, or leave the value as an empty string until you have a resource. Add revision sheet links under `revision`, and full papers under `mockTests`. Put the official PDF in `exam.syllabusLink` and verified official state websites in `exam.officialLinks`.

To add another full paper, copy one object in `mockTests` and change its name, description, and URL. Keep the punctuation and braces in place so the JavaScript stays valid.

## Exam dates and syllabus

Andhra Pradesh EAPCET and Telangana EAPCET have separate notices. The date fields start as “To be announced” so the site does not publish unverified dates. Update `exam.applicationDate`, `exam.examDate`, and the official links in `data.js` after checking the current official notice. The listed study topics are a starter outline; verify the current syllabus PDF for your state and exam year.

## Files

- `index.html` — home and navigation
- `exam-dates.html` — application and exam timeline
- `syllabus.html` — official syllabus PDF and subject links
- `math.html`, `physics.html`, `chemistry.html` — subject topic pages
- `revision.html` — formula sheets and quick notes
- `mock-tests.html` — full papers
- `timer.html` — browser based focus timer
- `data.js` — editable study content and links
- `app.js` — shared page behavior
- `styles.css` — responsive design

The site uses Google Fonts when an internet connection is available; browser fallback fonts are included.

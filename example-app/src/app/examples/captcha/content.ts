import { ExampleContent } from 'src/app/example-registry';
import { CaptchaExampleComponent } from './captcha.component';
import content from './captcha.component.ts.txt';
import server from './server.ts.txt';
import html from './captcha.component.html.txt';
import scss from './captcha.component.scss.txt';

const exampleContent: ExampleContent = {
  component: CaptchaExampleComponent,
  assets: [
    { label: 'Component', language: 'typescript', content },
    { label: 'HTML', language: 'html', content: html },
    { label: 'SCSS', language: 'css', content: scss },
    { label: 'Server', language: 'typescript', content: server },
  ],
};

export default exampleContent;

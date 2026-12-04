import { Component, provideZonelessChangeDetection } from "@angular/core";
import { JsonPipe } from "@angular/common";
import { bootstrapApplication } from "@angular/platform-browser";
import { Preforms } from "@preforms/angular/core";
import { provideNativeForms } from "@preforms/angular/native";
import { Email, Password, Submit } from "@preforms/ts";

@Component({
  selector: "app-login",
  imports: [Preforms, JsonPipe],
  providers: [provideNativeForms()],
  template: `<preforms [fields]="fields" (submittedData)="value = $event" /><pre>{{ value | json }}</pre>`,
})
export class LoginComponent {
  fields = [new Email(), new Password(), new Submit("Sign in")];
  value: unknown = null;
}

bootstrapApplication(LoginComponent, { providers: [provideZonelessChangeDetection()] });

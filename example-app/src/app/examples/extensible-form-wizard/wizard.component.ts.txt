import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';

import { WizardField } from './wizard.field';
import { PreformsElement } from '@preforms/angular/core';
import { BaseFieldComponent, PreformsFieldGroupComponent } from '@preforms/angular/core';

@PreformsElement({
  component: 'wizard',
})
@Component({
  selector: 'app-wizard-field',
  templateUrl: './wizard.component.html',
  imports: [MatButtonModule, MatStepperModule, PreformsFieldGroupComponent],
})
export class WizardFieldComponent extends BaseFieldComponent<FormGroup, WizardField> {
  formGroup(key: string) {
    return this.control.get(key) as FormGroup;
  }
}

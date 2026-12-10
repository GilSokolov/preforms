import { Component } from '@angular/core';
import { OutputFieldBase, PreformsElement } from '@preforms/angular/core';
import { OutputField } from '@preforms/ts';

/** A calculated field drawn as a health bar. Its value is the HP left. */
export class HpMeterField extends OutputField {
  override readonly component = 'hp-meter';
}

@PreformsElement({ component: 'hp-meter' })
@Component({
  selector: 'app-hp-meter',
  template: `
    <label [class]="field.className">
      HP {{ left }} / {{ max }}
      <meter
        min="0"
        [max]="max"
        [low]="max * 0.25"
        [high]="max * 0.5"
        [optimum]="max"
        [value]="left"
      >
        {{ left }}
      </meter>
    </label>
  `,
})
export class HpMeterComponent extends OutputFieldBase {
  /** The full HP is the `hp` field next to this one in the same group. */
  get max(): number {
    return Number(this.control.parent?.get('hp')?.value ?? 0);
  }

  /** Nothing calculated yet means nobody has been hit. */
  get left(): number {
    return Number(this.output ?? this.max);
  }
}

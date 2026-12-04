import { Component, inject } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { IValidationProblemDetails, setServerSideValidationErrors } from '@enigmatry/entry-components/validation';
import { FormlyFieldConfig } from '@ngx-formly/core';
import { ValidationService } from '../../validation.service';

@Component({
    selector: 'app-complex-formly-form-validation-example',
    templateUrl: './complex-formly-form-validation-example.component.html',
    styleUrls: ['./complex-formly-form-validation-example.component.scss'],
    standalone: false
})
export class ComplexFormlyFormValidationExampleComponent {
  form = new FormGroup({});
  model = {
    personalInfo: {
      firstName: 'John',
      lastName: 'Doe'
    },
    partnerInfo: {
      firstName: 'Johanna',
      lastName: 'Doe'
    },
    children: ['Dragana', 'Jovana', 'Mila']
  };
  fields: FormlyFieldConfig[] = [
    {
      type: 'field-set',
      key: 'personalInfo',
      props: { label: 'Personal Info' },
      fieldGroup: [
        {
          key: 'firstName',
          type: 'input',
          props: { label: 'First name', required: true }
        },
        {
          key: 'lastName',
          type: 'input',
          props: { label: 'Last name', required: true }
        }
      ]
    },
    {
      type: 'field-set',
      key: 'partnerInfo',
      props: { label: 'Partner Info' },
      fieldGroup: [
        {
          key: 'firstName',
          type: 'input',
          props: { label: 'First name', required: true }
        },
        {
          key: 'lastName',
          type: 'input',
          props: { label: 'Last name', required: true }
        }
      ]
    },
    {
      key: 'children',
      type: 'repeat-name',
      props: { label: 'Children' },
      fieldArray: {
        key: 'name',
        type: 'input',
        props: { label: 'Name', required: true }
      }
    }
  ];
  validationResult: IValidationProblemDetails | undefined;
  private readonly _validationService: ValidationService = inject(ValidationService);

  submitForm() {
    this._validationService.submitWithComplexValidationErrors()
      .subscribe({
        error: (error: IValidationProblemDetails) => {
          /** Applies received server side validation errors to the form */
          setServerSideValidationErrors(error, this.form);
          this.validationResult = error;
        }
      });
  }
}

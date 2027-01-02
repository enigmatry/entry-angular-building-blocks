import { Component } from '@angular/core';
import { PermissionExampleService } from './permission.service';
import { EntryPermissionDirective, EntryPermissionService } from '@enigmatry/entry-components/permissions';

@Component({
    selector: 'app-permissions-example',
    templateUrl: './permissions-example.component.html',
    styleUrl: './permissions-example.component.scss',
    imports: [EntryPermissionDirective],
    providers: [{ provide: EntryPermissionService, useClass: PermissionExampleService }]
})
export class PermissionsExampleComponent {
}

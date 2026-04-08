import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { PreviewDialogData } from './preview-dialog.data';
import { WebComponentDialogComponent } from '@universal-robots/contribution-api/angular';

@Component({
    selector: 'app-preview-dialog',
    templateUrl: './preview-dialog.component.html',
    styleUrls: ['./preview-dialog.component.scss'],
    standalone: false
})
export class PreviewDialogComponent implements WebComponentDialogComponent, OnInit {
    @Input()
    inputData: PreviewDialogData;

    @Output()
    outputDataChange = new EventEmitter();

    @Output()
    canSave = new EventEmitter<boolean>();

    constructor() {}

    ngOnInit(): void {
        this.outputDataChange.emit(this.inputData);
    }

    onReverseButtonClick() {
        this.inputData.blocking = !this.inputData.blocking;
        this.outputDataChange.emit(this.inputData);
    }
}

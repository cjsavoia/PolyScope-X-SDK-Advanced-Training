import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ProgramPresenter, ProgramPresenterAPI, RobotSettings } from '@universal-robots/contribution-api';
import { MyDaemonProgramNode } from './my-daemon-program.node';
import { first } from 'rxjs/operators';
import { MyDaemonApplicationNode } from '../my-daemon-application/my-daemon-application.node';
import { VENDOR_ID, URCAP_ID } from '../../../generated/contribution-constants';

@Component({
    templateUrl: './my-daemon-program.component.html',
    styleUrls: ['./my-daemon-program.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})

export class MyDaemonProgramComponent implements OnChanges, ProgramPresenter {
    @Input() presenterAPI: ProgramPresenterAPI;
    @Input() robotSettings: RobotSettings;
    @Input() contributedNode: MyDaemonProgramNode;

    options = ['Info', 'Warning', 'Error'];
    applicationNode: MyDaemonApplicationNode;

    constructor(
        protected readonly translateService: TranslateService,
        protected readonly cd: ChangeDetectorRef
    ) {
    }

    async ngOnChanges(changes: SimpleChanges): Promise<void> {
        this.applicationNode = await this.presenterAPI.applicationService.getApplicationNode(
            `${VENDOR_ID}-${URCAP_ID}-my-daemon-application`
        ) as MyDaemonApplicationNode;

        if (this.applicationNode && this.contributedNode) {
            this.contributedNode.parameters.text = this.applicationNode.text ?? 'not set';
            console.log(this.applicationNode.text);
        }

        if (changes?.robotSettings) {
            if (!changes?.robotSettings?.currentValue) {
                return;
            }

            if (changes?.robotSettings?.isFirstChange()) {
                if (changes?.robotSettings?.currentValue) {
                    this.translateService.use(changes?.robotSettings?.currentValue?.language);
                }
                this.translateService.setDefaultLang('en');
            }

            this.translateService
                .use(changes?.robotSettings?.currentValue?.language)
                .pipe(first())
                .subscribe(() => {
                    this.cd.detectChanges();
                });
        }
    }

    async openPreviewDialog() {
        await this.presenterAPI.dialogService.openCustomDialog(
            `${VENDOR_ID}-${URCAP_ID}-preview-dialog`, null
        );
    }

    async saveNode() {
        this.cd.detectChanges();
        await this.presenterAPI.programNodeService.updateNode(this.contributedNode);
    }
}

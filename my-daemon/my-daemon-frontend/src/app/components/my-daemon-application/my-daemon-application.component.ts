import { TranslateService } from '@ngx-translate/core';
import { first } from 'rxjs/operators';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ApplicationPresenterAPI, ApplicationPresenter, RobotSettings, PayloadLimits } from '@universal-robots/contribution-api';
import { MyDaemonApplicationNode } from './my-daemon-application.node';
import { XmlRpcClient } from '../xmlrpc/xmlrpc-client';
import { VENDOR_ID, URCAP_ID } from '../../../generated/contribution-constants';

@Component({
    templateUrl: './my-daemon-application.component.html',
    styleUrls: ['./my-daemon-application.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class MyDaemonApplicationComponent implements ApplicationPresenter, OnChanges {
    @Input() applicationAPI: ApplicationPresenterAPI;
    @Input() robotSettings: RobotSettings;
    @Input() applicationNode: MyDaemonApplicationNode;

    private xmlrpc: XmlRpcClient;
    apiResponse: Promise<PayloadLimits> | null = null;

    constructor(
        protected readonly translateService: TranslateService,
        protected readonly cd: ChangeDetectorRef
    ) {
    }

    ngOnChanges(changes: SimpleChanges): void {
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

        const url = this.applicationAPI.getContainerContributionURL(VENDOR_ID, URCAP_ID, 'my-daemon-backend', 'xmlrpc');
        this.xmlrpc = new XmlRpcClient(`${location.protocol}//${url}/`);
        if (this.applicationNode?.text) {
            this.xmlrpc.methodCall('set_text', this.applicationNode.text)
                .then(() => this.xmlrpc.methodCall('get_text'))
                .then(res => console.log(res));
        } else {
            this.xmlrpc.methodCall('get_text').then(res => console.log(res));
        }
    }

    onTextChanged($event: string) {
        this.applicationNode.text = ($event && $event.trim() !== '') ? $event : undefined;
        this.xmlrpc.methodCall('set_text', this.applicationNode.text);
        this.saveNode();
    }

    onButtonPress(): void {
        this.apiResponse = this.applicationAPI.safetyService.getPayloadLimits();
    }

    saveNode() {
        this.cd.detectChanges();
        this.applicationAPI.applicationNodeService.updateNode(this.applicationNode);
    }
}

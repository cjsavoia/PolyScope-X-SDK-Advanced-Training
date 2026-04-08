import { DoBootstrap, Injector, NgModule } from '@angular/core';
import { MyDaemonApplicationComponent } from './components/my-daemon-application/my-daemon-application.component';
import { MyDaemonProgramComponent } from './components/my-daemon-program/my-daemon-program.component';
import { MyDaemonSmartskillComponent } from './components/my-daemon-smartskill/my-daemon-smartskill.component';
import { PreviewDialogComponent } from './components/my-daemon-program/preview-dialog/preview-dialog.component';

import { UIAngularComponentsModule } from '@universal-robots/ui-angular-components';
import { BrowserModule } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { HttpBackend, HttpClientModule } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import {MultiTranslateHttpLoader} from 'ngx-translate-multi-http-loader';
import { PATH } from '../generated/contribution-constants';
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";

export const httpLoaderFactory = (http: HttpBackend) =>
    new MultiTranslateHttpLoader(http, [
      { prefix: PATH + '/assets/i18n/', suffix: '.json' },
      { prefix: './ui/assets/i18n/', suffix: '.json' },
    ]);

@NgModule({
    declarations: [
        MyDaemonApplicationComponent,
        MyDaemonProgramComponent,
        MyDaemonSmartskillComponent,
        PreviewDialogComponent
    ],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        UIAngularComponentsModule,
        HttpClientModule,
        TranslateModule.forRoot({
            loader: { provide: TranslateLoader, useFactory: httpLoaderFactory, deps: [HttpBackend] },
            useDefaultLang: false,
        })
    ],
    providers: [],
})

export class AppModule implements DoBootstrap {
    constructor(private injector: Injector) {
    }

    ngDoBootstrap() {
        const mydaemonapplicationComponent = createCustomElement(MyDaemonApplicationComponent, {injector: this.injector});
        customElements.define('urcaps-r-us-my-daemon-my-daemon-application', mydaemonapplicationComponent);
        const mydaemonprogramComponent = createCustomElement(MyDaemonProgramComponent, {injector: this.injector});
        customElements.define('urcaps-r-us-my-daemon-my-daemon-program', mydaemonprogramComponent);
        const mydaemonsmartskillComponent = createCustomElement(MyDaemonSmartskillComponent, {injector: this.injector});
        customElements.define('urcaps-r-us-my-daemon-my-daemon-smartskill', mydaemonsmartskillComponent);
        const previewDialogComponent = createCustomElement(PreviewDialogComponent, {injector: this.injector});
        customElements.define('urcaps-r-us-my-daemon-preview-dialog', previewDialogComponent);
    }

    registerWorkersWithWebPack() {
        new Worker(new URL('./components/my-daemon-application/my-daemon-application.behavior.worker.ts'
            /* webpackChunkName: "my-daemon-application.worker" */, import.meta.url), {
            name: 'my-daemon-application',
            type: 'module'
        });
        new Worker(new URL('./components/my-daemon-program/my-daemon-program.behavior.worker.ts'
            /* webpackChunkName: "my-daemon-program.worker" */, import.meta.url), {
            name: 'my-daemon-program',
            type: 'module'
        });
        new Worker(new URL('./components/my-daemon-smartskill/my-daemon-smartskill.behavior.worker.ts'
            /* webpackChunkName: "my-daemon-smartskill.worker" */, import.meta.url), {
            name: 'my-daemon-smartskill',
            type: 'module'
        });
    }
}

import {ComponentFixture, TestBed} from '@angular/core/testing';
import { MyDaemonApplicationComponent} from "./MyDaemonApplication.component";
import {TranslateLoader, TranslateModule} from "@ngx-translate/core";
import {Observable, of} from "rxjs";

describe('MyDaemonApplicationComponent', () => {
  let fixture: ComponentFixture<MyDaemonApplicationComponent>;
  let component: MyDaemonApplicationComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MyDaemonApplicationComponent],
      imports: [TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader, useValue: {
            getTranslation(): Observable<Record<string, string>> {
              return of({});
            }
          }
        }
      })],
    }).compileComponents();

    fixture = TestBed.createComponent(MyDaemonApplicationComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});

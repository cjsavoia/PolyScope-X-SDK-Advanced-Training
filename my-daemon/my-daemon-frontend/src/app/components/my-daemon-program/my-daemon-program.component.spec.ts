import {ComponentFixture, TestBed} from '@angular/core/testing';
import {my-daemon-programComponent} from "./my-daemon-program.component";
import {TranslateLoader, TranslateModule} from "@ngx-translate/core";
import {Observable, of} from "rxjs";

describe('MyDaemonProgramComponent', () => {
  let fixture: ComponentFixture<MyDaemonProgramComponent>;
  let component: MyDaemonProgramComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MyDaemonProgramComponent],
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

    fixture = TestBed.createComponent(MyDaemonProgramComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DrugForm } from './drug-form';

describe('DrugForm', () => {
  let component: DrugForm;
  let fixture: ComponentFixture<DrugForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrugForm],
    }).compileComponents();

    fixture = TestBed.createComponent(DrugForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

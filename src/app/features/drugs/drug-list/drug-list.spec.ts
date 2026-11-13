import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DrugList } from './drug-list';

describe('DrugList', () => {
  let component: DrugList;
  let fixture: ComponentFixture<DrugList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrugList],
    }).compileComponents();

    fixture = TestBed.createComponent(DrugList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

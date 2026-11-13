import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InvoiceFormDialog } from './invoice-form-dialog';

describe('InvoiceFormDialog', () => {
  let component: InvoiceFormDialog;
  let fixture: ComponentFixture<InvoiceFormDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceFormDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvoiceFormDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

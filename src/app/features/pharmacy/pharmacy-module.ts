import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PharmacyRoutingModule } from './pharmacy-routing-module';
import { PharmacyList } from './pharmacy-list/pharmacy-list';
import { PharmacyFormDialog } from './pharmacy-form-dialog/pharmacy-form-dialog';

@NgModule({
  imports: [CommonModule, PharmacyRoutingModule, PharmacyList, PharmacyFormDialog],
})
export class PharmacyModule {}

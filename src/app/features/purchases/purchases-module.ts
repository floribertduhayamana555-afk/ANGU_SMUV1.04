import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PurchasesRoutingModule } from './purchases-routing-module';
import { PurchaseDetList } from './purchase-det-list/purchase-det-list';
import { PurchaseFormDialog } from './purchase-form-dialog/purchase-form-dialog';

@NgModule({
  imports: [CommonModule, PurchasesRoutingModule, PurchaseDetList, PurchaseFormDialog],
})
export class PurchasesModule {}

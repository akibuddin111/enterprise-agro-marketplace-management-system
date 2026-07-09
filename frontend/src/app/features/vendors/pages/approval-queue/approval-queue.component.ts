import { Component, OnInit } from '@angular/core';

import { VendorRecord } from '../../vendor.model';
import { VendorService } from '../../vendor.service';

@Component({
  selector: 'app-approval-queue',
  templateUrl: './approval-queue.component.html',
  styleUrls: ['./approval-queue.component.css']
})
export class ApprovalQueueComponent implements OnInit {
  queue: VendorRecord[] = [];

  constructor(private vendorService: VendorService) {}

  ngOnInit(): void {
    this.loadQueue();
  }

  loadQueue(): void {
    this.vendorService.getApprovalQueue().subscribe((queue) => (this.queue = queue));
  }

  approveVendor(vendor: VendorRecord): void {
    if (!vendor.id) {
      return;
    }

    this.vendorService.approveVendor(vendor.id).subscribe(() => this.loadQueue());
  }

  rejectVendor(vendor: VendorRecord): void {
    if (!vendor.id) {
      return;
    }

    this.vendorService.rejectVendor(vendor.id).subscribe(() => this.loadQueue());
  }
}

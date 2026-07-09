import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ShipmentRecord } from '../../shipment.model';
import { ShipmentService } from '../../shipment.service';

@Component({
  selector: 'app-shipment-print',
  templateUrl: './shipment-print.component.html',
  styleUrls: ['./shipment-print.component.css']
})
export class ShipmentPrintComponent implements OnInit {
  shipment?: ShipmentRecord;

  constructor(private route: ActivatedRoute, private shipmentService: ShipmentService) {}

  ngOnInit(): void {
    const shipmentId = Number(this.route.snapshot.paramMap.get('id'));
    if (shipmentId) {
      this.shipmentService.getShipmentById(shipmentId).subscribe((shipment) => {
        this.shipment = shipment;
        if (shipment?.shipmentCode) {
          document.title = `${shipment.shipmentCode} Delivery Note | KrishiSheba`;
        }
      });
    }
  }

  printDocument(): void {
    window.print();
  }
}

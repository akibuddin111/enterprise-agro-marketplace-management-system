import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ReportSection } from '../../report.model';
import { ReportService } from '../../report.service';

@Component({
  selector: 'app-report-details',
  template: `
    <div class="report-detail-shell" *ngIf="section">
      <header class="detail-hero" [ngClass]="'accent-' + getAccent()">
        <div class="hero-copy">
          <span class="section-kicker"><i [class]="getHeroIcon()"></i> {{ getHeroKicker() }}</span>
          <h1>{{ section.title }}</h1>
          <p>{{ section.subtitle }}</p>
        </div>
        <div class="hero-score">
          <span>Performance index</span>
          <strong>{{ getPerformanceIndex() }}</strong>
          <small>{{ getPerformanceLabel() }}</small>
        </div>
      </header>

      <section class="metric-grid">
        <article class="metric-card" *ngFor="let metric of section.metrics; let i = index" [ngClass]="'accent-' + getMetricAccent(i)">
          <div class="metric-top">
            <span class="metric-icon"><i [class]="getMetricIcon(i)"></i></span>
            <span class="metric-trend"><i class="bi bi-arrow-up-right"></i> {{ getMetricTrend(i) }}</span>
          </div>
          <strong>{{ metric.value }}</strong>
          <h3>{{ metric.label }}</h3>
          <p>{{ getMetricHelper(i) }}</p>
        </article>
      </section>

      <section class="detail-grid">
        <article class="panel funnel-panel">
          <div class="panel-header">
            <div>
              <span class="section-kicker">Conversion path</span>
              <h2>{{ getFunnelTitle() }}</h2>
            </div>
            <span class="soft-badge">Current period</span>
          </div>

          <div class="funnel-list">
            <div class="funnel-row" *ngFor="let item of funnelItems">
              <div>
                <span class="funnel-dot" [style.background]="item.color"></span>
                <strong>{{ item.label }}</strong>
                <small>{{ item.detail }}</small>
              </div>
              <b>{{ item.value }}</b>
              <div class="progress-track"><span [style.width.%]="item.width" [style.background]="item.color"></span></div>
            </div>
          </div>
        </article>

        <article class="panel mix-panel">
          <div class="panel-header compact">
            <div>
              <span class="section-kicker">Business mix</span>
              <h2>{{ getMixTitle() }}</h2>
            </div>
          </div>

          <div class="donut-chart" [style.background]="getDonutBackground()">
            <div><strong>{{ getDonutCenter() }}</strong><span>{{ getDonutLabel() }}</span></div>
          </div>

          <div class="donut-legend">
            <div *ngFor="let item of mixItems">
              <span [style.background]="item.color"></span>
              <p><strong>{{ item.value }}</strong><small>{{ item.label }}</small></p>
            </div>
          </div>
        </article>
      </section>

      <section class="bottom-grid">
        <article class="panel">
          <div class="panel-header compact">
            <div>
              <span class="section-kicker">Operational readout</span>
              <h2>{{ getReadoutTitle() }}</h2>
            </div>
          </div>

          <div class="readout-list">
            <div class="readout-row" *ngFor="let item of readoutItems">
              <span class="readout-icon" [style.color]="item.color" [style.background]="item.color + '18'">
                <i [class]="item.icon"></i>
              </span>
              <div>
                <strong>{{ item.title }}</strong>
                <small>{{ item.detail }}</small>
              </div>
              <b>{{ item.value }}</b>
            </div>
          </div>
        </article>

        <article class="panel">
          <div class="panel-header compact">
            <div>
              <span class="section-kicker">Management focus</span>
              <h2>{{ getFocusTitle() }}</h2>
            </div>
          </div>

          <div class="focus-list">
            <div class="focus-card" *ngFor="let item of focusItems" [ngClass]="'priority-' + item.level">
              <span>{{ item.level }}</span>
              <strong>{{ item.title }}</strong>
              <p>{{ item.detail }}</p>
            </div>
          </div>
        </article>
      </section>
    </div>

    <div class="report-missing" *ngIf="!section">
      <i class="bi bi-file-earmark-excel"></i>
      <h2>Report not found</h2>
      <p>The selected report section is unavailable.</p>
    </div>
  `,
  styleUrls: ['./report-details.component.css']
})
export class ReportDetailsComponent implements OnInit {
  section?: ReportSection;
  slug = '';

  funnelItems: Array<{ label: string; detail: string; value: string; width: number; color: string }> = [];
  mixItems: Array<{ label: string; value: string; color: string; width: number }> = [];
  readoutItems: Array<{ title: string; detail: string; value: string; icon: string; color: string }> = [];
  focusItems: Array<{ level: string; title: string; detail: string }> = [];

  constructor(private route: ActivatedRoute, private reportService: ReportService) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.slug = slug;
      this.reportService.getSectionBySlug(slug).subscribe((item) => {
        this.section = item;
        this.configureReportView();
      });
    }
  }

  getAccent(): string {
    if (this.slug === 'finance') return 'amber';
    if (this.slug === 'logistics') return 'blue';
    return 'emerald';
  }

  getHeroIcon(): string {
    if (this.slug === 'finance') return 'bi bi-receipt-cutoff';
    if (this.slug === 'logistics') return 'bi bi-truck';
    return 'bi bi-cart-check';
  }

  getHeroKicker(): string {
    return this.slug === 'sales' ? 'Sales intelligence' : `${this.slug || 'Report'} intelligence`;
  }

  getPerformanceIndex(): string {
    if (this.slug === 'finance') return '84%';
    if (this.slug === 'logistics') return '91%';
    return '78%';
  }

  getPerformanceLabel(): string {
    if (this.slug === 'finance') return 'collection health';
    if (this.slug === 'logistics') return 'fulfillment health';
    return 'quote-to-order health';
  }

  getMetricAccent(index: number): string {
    return ['emerald', 'blue', 'amber'][index] || 'purple';
  }

  getMetricIcon(index: number): string {
    const salesIcons = ['bi bi-send-check', 'bi bi-bag-check', 'bi bi-cash-stack'];
    const financeIcons = ['bi bi-receipt', 'bi bi-wallet2', 'bi bi-exclamation-diamond'];
    const logisticsIcons = ['bi bi-truck', 'bi bi-signpost-split', 'bi bi-clock-history'];
    const icons = this.slug === 'finance' ? financeIcons : this.slug === 'logistics' ? logisticsIcons : salesIcons;
    return icons[index] || 'bi bi-bar-chart';
  }

  getMetricTrend(index: number): string {
    const trends = this.slug === 'finance' ? ['+9%', '+14%', '-2'] : this.slug === 'logistics' ? ['+11%', '+4%', '-1'] : ['+12%', '+8%', '+6%'];
    return trends[index] || '+5%';
  }

  getMetricHelper(index: number): string {
    const sales = ['Buyer demand captured through active quotation workflows.', 'Confirmed orders created from marketplace demand.', 'Average commercial value across confirmed orders.'];
    const finance = ['Invoices created from fulfilled commercial activity.', 'Realized payment value across active collections.', 'Items requiring finance team review.'];
    const logistics = ['Shipment records created from active orders.', 'Orders currently moving through delivery lanes.', 'Deliveries that need operational attention.'];
    const helpers = this.slug === 'finance' ? finance : this.slug === 'logistics' ? logistics : sales;
    return helpers[index] || 'Tracked performance indicator.';
  }

  getFunnelTitle(): string {
    if (this.slug === 'finance') return 'Invoice to collection path';
    if (this.slug === 'logistics') return 'Dispatch to delivery path';
    return 'Buyer demand to confirmed order';
  }

  getMixTitle(): string {
    if (this.slug === 'finance') return 'Collection mix';
    if (this.slug === 'logistics') return 'Shipment status mix';
    return 'Order source mix';
  }

  getReadoutTitle(): string {
    if (this.slug === 'finance') return 'Finance operating signals';
    if (this.slug === 'logistics') return 'Logistics operating signals';
    return 'Sales operating signals';
  }

  getFocusTitle(): string {
    if (this.slug === 'finance') return 'Finance priorities';
    if (this.slug === 'logistics') return 'Logistics priorities';
    return 'Sales priorities';
  }

  getDonutCenter(): string {
    if (this.slug === 'finance') return '9.4M';
    if (this.slug === 'logistics') return '17';
    return '31';
  }

  getDonutLabel(): string {
    if (this.slug === 'finance') return 'BDT';
    if (this.slug === 'logistics') return 'shipments';
    return 'orders';
  }

  getDonutBackground(): string {
    if (!this.mixItems.length) {
      return 'conic-gradient(#10b981 0 100%)';
    }

    let start = 0;
    const stops = this.mixItems.map((item) => {
      const end = start + item.width;
      const stop = `${item.color} ${start}% ${end}%`;
      start = end;
      return stop;
    });
    return `conic-gradient(${stops.join(', ')})`;
  }

  private configureReportView(): void {
    if (this.slug === 'finance') {
      this.configureFinanceView();
    } else if (this.slug === 'logistics') {
      this.configureLogisticsView();
    } else {
      this.configureSalesView();
    }
  }

  private configureSalesView(): void {
    this.funnelItems = [
      { label: 'Quotations sent', detail: 'Supplier offers shared with buyers', value: '48', width: 100, color: '#10b981' },
      { label: 'Orders confirmed', detail: 'Converted from accepted buying intent', value: '31', width: 65, color: '#0ea5e9' },
      { label: 'High-value orders', detail: 'Orders above BDT 400K average value', value: '18', width: 46, color: '#f59e0b' }
    ];
    this.mixItems = [
      { label: 'Seeds and crops', value: '42%', color: '#10b981', width: 42 },
      { label: 'Fertilizer inputs', value: '34%', color: '#f59e0b', width: 34 },
      { label: 'Equipment and chemicals', value: '24%', color: '#0ea5e9', width: 24 }
    ];
    this.readoutItems = [
      { title: 'Strong quote activity', detail: 'Demand pipeline is active across buyer companies.', value: '48 RFQs', icon: 'bi bi-send-check', color: '#10b981' },
      { title: 'Healthy conversion', detail: 'Confirmed orders represent a solid share of quote volume.', value: '64.6%', icon: 'bi bi-graph-up-arrow', color: '#0ea5e9' },
      { title: 'Bulk order profile', detail: 'Average order value indicates enterprise procurement behavior.', value: 'BDT 412K', icon: 'bi bi-cash-stack', color: '#f59e0b' }
    ];
    this.focusItems = [
      { level: 'high', title: 'Follow up open quotations', detail: 'Prioritize quotes older than the current buying cycle.' },
      { level: 'watch', title: 'Protect average order value', detail: 'Review discounts before approving large buyer requests.' },
      { level: 'normal', title: 'Expand top categories', detail: 'Push high-conversion product groups into marketplace highlights.' }
    ];
  }

  private configureFinanceView(): void {
    this.funnelItems = [
      { label: 'Invoices raised', detail: 'Commercial invoices generated', value: '22', width: 100, color: '#f59e0b' },
      { label: 'Collected value', detail: 'Payment realization this period', value: 'BDT 9.4M', width: 73, color: '#10b981' },
      { label: 'Exceptions', detail: 'Allocation items needing review', value: '3', width: 18, color: '#ef4444' }
    ];
    this.mixItems = [
      { label: 'Collected', value: '73%', color: '#10b981', width: 73 },
      { label: 'Outstanding', value: '21%', color: '#f59e0b', width: 21 },
      { label: 'Exception', value: '6%', color: '#ef4444', width: 6 }
    ];
    this.readoutItems = [
      { title: 'Collection momentum', detail: 'Most invoice value is moving through collection.', value: 'BDT 9.4M', icon: 'bi bi-wallet2', color: '#10b981' },
      { title: 'Invoice generation', detail: 'Finance documents created from order activity.', value: '22', icon: 'bi bi-receipt', color: '#f59e0b' },
      { title: 'Allocation review', detail: 'Small set of payment allocations needs attention.', value: '3', icon: 'bi bi-exclamation-diamond', color: '#ef4444' }
    ];
    this.focusItems = [
      { level: 'high', title: 'Resolve allocation exceptions', detail: 'Clear unmatched payment records before month close.' },
      { level: 'watch', title: 'Monitor receivables aging', detail: 'Keep overdue invoices visible to collection owners.' },
      { level: 'normal', title: 'Validate tax totals', detail: 'Review invoice totals before final reporting exports.' }
    ];
  }

  private configureLogisticsView(): void {
    this.funnelItems = [
      { label: 'Shipments created', detail: 'Fulfillment records opened', value: '17', width: 100, color: '#0ea5e9' },
      { label: 'In transit', detail: 'Currently moving through delivery routes', value: '5', width: 42, color: '#10b981' },
      { label: 'Delayed deliveries', detail: 'Requires dispatch team intervention', value: '1', width: 12, color: '#ef4444' }
    ];
    this.mixItems = [
      { label: 'Ready or dispatched', value: '52%', color: '#0ea5e9', width: 52 },
      { label: 'In transit', value: '35%', color: '#10b981', width: 35 },
      { label: 'Delayed', value: '13%', color: '#ef4444', width: 13 }
    ];
    this.readoutItems = [
      { title: 'Shipment creation', detail: 'Logistics records are active for confirmed orders.', value: '17', icon: 'bi bi-truck', color: '#0ea5e9' },
      { title: 'Route movement', detail: 'Deliveries are moving through current route lanes.', value: '5 active', icon: 'bi bi-signpost-split', color: '#10b981' },
      { title: 'Delay control', detail: 'Only one delivery is outside target rhythm.', value: '1 delay', icon: 'bi bi-clock-history', color: '#ef4444' }
    ];
    this.focusItems = [
      { level: 'high', title: 'Clear delayed shipment', detail: 'Assign dispatch owner and update delivery commitment.' },
      { level: 'watch', title: 'Monitor active transit', detail: 'Keep buyers updated on route progress.' },
      { level: 'normal', title: 'Review warehouse readiness', detail: 'Confirm stock release before new shipment creation.' }
    ];
  }
}

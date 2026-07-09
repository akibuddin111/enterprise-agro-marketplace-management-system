import { Component, OnInit } from '@angular/core';

import { ReportKpi, ReportSection } from '../../report.model';
import { ReportService } from '../../report.service';

@Component({
  selector: 'app-reports-dashboard',
  template: `
    <div class="reports-command-center">
      <header class="reports-hero">
        <div class="hero-copy">
          <span class="section-kicker"><i class="bi bi-file-earmark-bar-graph"></i> Analytics command center</span>
          <h1>Reports & Analytics</h1>
          <p>Operational reporting across sales, finance, logistics, workflow, and portfolio health.</p>
        </div>
        <div class="hero-status">
          <span><i class="bi bi-check-circle-fill"></i> Reporting suite ready</span>
          <strong>{{ sections.length }} report lanes</strong>
        </div>
      </header>

      <section class="kpi-grid">
        <article class="kpi-card" *ngFor="let item of kpis; let i = index" [ngClass]="'accent-' + getKpiAccent(i)">
          <div class="kpi-top">
            <span class="kpi-icon"><i [class]="getKpiIcon(i)"></i></span>
            <span class="trend-pill" [ngClass]="getKpiTone(item.delta)">
              <i class="bi" [ngClass]="item.delta.trim().startsWith('-') ? 'bi-arrow-down-right' : 'bi-arrow-up-right'"></i>
              {{ item.delta }}
            </span>
          </div>
          <strong class="kpi-value">{{ item.value }}</strong>
          <h3>{{ item.label }}</h3>
          <p>Current reporting period</p>
        </article>
      </section>

      <section class="reports-grid">
        <article class="report-panel" *ngFor="let section of sections; let sectionIndex = index" [ngClass]="'accent-' + getSectionAccent(section.slug)">
          <div class="panel-header">
            <span class="panel-icon"><i [class]="getSectionIcon(section.slug)"></i></span>
            <a [routerLink]="['../details', section.slug]">View Report <i class="bi bi-arrow-up-right"></i></a>
          </div>

          <div class="panel-copy">
            <span class="section-kicker">{{ section.slug }} intelligence</span>
            <h2>{{ section.title }}</h2>
            <p>{{ section.subtitle }}</p>
          </div>

          <div class="metric-list">
            <div class="metric-row" *ngFor="let metric of section.metrics; let metricIndex = index">
              <div>
                <span>{{ metric.label }}</span>
                <strong>{{ metric.value }}</strong>
              </div>
              <div class="progress-track">
                <span [style.width.%]="getMetricWidth(sectionIndex, metricIndex)"></span>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section class="insight-layout">
        <article class="insight-panel wide">
          <div class="panel-title">
            <div>
              <span class="section-kicker">Executive snapshot</span>
              <h2>Marketplace reporting coverage</h2>
            </div>
            <span class="soft-badge">Synced just now</span>
          </div>

          <div class="coverage-grid">
            <div class="coverage-item" *ngFor="let section of sections; let i = index" [ngClass]="'accent-' + getSectionAccent(section.slug)">
              <span>{{ i + 1 }}</span>
              <div>
                <strong>{{ section.title }}</strong>
                <p>{{ section.metrics.length }} tracked indicators</p>
              </div>
            </div>
          </div>
        </article>

        <article class="insight-panel">
          <div class="panel-title compact">
            <div>
              <span class="section-kicker">Focus areas</span>
              <h2>Report mix</h2>
            </div>
          </div>
          <div class="donut-chart">
            <div><strong>{{ sections.length }}</strong><span>lanes</span></div>
          </div>
          <div class="donut-legend">
            <div *ngFor="let section of sections" [ngClass]="'accent-' + getSectionAccent(section.slug)">
              <span></span>
              <p><strong>{{ section.slug | titlecase }}</strong><small>{{ section.title }}</small></p>
            </div>
          </div>
        </article>
      </section>
    </div>
  `,
  styleUrls: ['./reports-dashboard.component.css']
})
export class ReportsDashboardComponent implements OnInit {
  kpis: ReportKpi[] = [];
  sections: ReportSection[] = [];

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.reportService.getKpis().subscribe((items) => (this.kpis = items));
    this.reportService.getSections().subscribe((items) => (this.sections = items));
  }

  getKpiIcon(index: number): string {
    return ['bi bi-graph-up-arrow', 'bi bi-wallet2', 'bi bi-truck', 'bi bi-shield-check'][index] || 'bi bi-bar-chart';
  }

  getKpiAccent(index: number): string {
    return ['emerald', 'amber', 'blue', 'purple'][index] || 'emerald';
  }

  getKpiTone(delta: string): string {
    return delta.trim().startsWith('-') ? 'improved' : 'positive';
  }

  getSectionIcon(slug: string): string {
    switch (slug) {
      case 'sales':
        return 'bi bi-cart-check';
      case 'finance':
        return 'bi bi-receipt-cutoff';
      case 'logistics':
        return 'bi bi-truck';
      default:
        return 'bi bi-file-earmark-bar-graph';
    }
  }

  getSectionAccent(slug: string): string {
    switch (slug) {
      case 'sales':
        return 'emerald';
      case 'finance':
        return 'amber';
      case 'logistics':
        return 'blue';
      default:
        return 'purple';
    }
  }

  getMetricWidth(sectionIndex: number, metricIndex: number): number {
    const widths = [
      [88, 64, 76],
      [72, 84, 38],
      [78, 52, 24]
    ];
    return widths[sectionIndex]?.[metricIndex] || 55;
  }
}

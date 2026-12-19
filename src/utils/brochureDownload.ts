import { AMENITIES, LOCATION_POINTS, PLOT_OPTIONS, PROJECT_INFO } from '../data/projectData';

export function downloadProjectBrochure(): void {
  const plotRows = PLOT_OPTIONS.map(
    (p) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #ded9ce;font-weight:600;">${p.guntas} Guntas</td>
        <td style="padding:10px 14px;border-bottom:1px solid #ded9ce;">${p.sqYards.toLocaleString('en-IN')} Sq. Yds.</td>
        <td style="padding:10px 14px;border-bottom:1px solid #ded9ce;">${p.sqFeet.toLocaleString('en-IN')} Sq. Ft.</td>
        <td style="padding:10px 14px;border-bottom:1px solid #ded9ce;">${p.villaFootprint}</td>
      </tr>`
  ).join('');

  const amenityItems = AMENITIES.map(
    (a) => `<li style="margin-bottom:8px;"><strong>${a.title}:</strong> ${a.description}</li>`
  ).join('');

  const locationRows = LOCATION_POINTS.map(
    (l) => `
      <tr>
        <td style="padding:8px 14px;border-bottom:1px solid #ded9ce;">${l.place}</td>
        <td style="padding:8px 14px;border-bottom:1px solid #ded9ce;font-weight:600;text-align:right;">${l.value}</td>
      </tr>`
  ).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROJECT_INFO.name} — Project Fact Sheet (${PROJECT_INFO.totalExtent})</title>
  <style>
    body { font-family: Georgia, serif; color: #1c241e; background: #f7f5f0; margin: 0; padding: 40px 24px; line-height: 1.6; }
    .sheet { max-width: 820px; margin: 0 auto; background: #ffffff; border: 1px solid #ded9ce; padding: 48px; }
    .kicker { font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #b85c3e; margin-bottom: 8px; }
    h1 { font-size: 38px; margin: 0 0 12px; color: #1e352b; }
    h2 { font-size: 22px; margin: 32px 0 12px; padding-bottom: 6px; border-bottom: 1px solid #ded9ce; color: #1e352b; }
    p, li, td, th { font-family: Arial, sans-serif; font-size: 14px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th { text-align: left; padding: 10px 14px; background: #efece4; color: #1e352b; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; }
    .summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin: 28px 0; padding: 20px; background: #1e352b; color: #f7f5f0; }
    .summary strong { display: block; font-family: Georgia, serif; font-size: 20px; color: #ffffff; }
    .summary span { font-family: Arial, sans-serif; font-size: 12px; color: #d5ded8; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #ded9ce; font-family: Arial, sans-serif; font-size: 13px; color: #525e55; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="kicker">${PROJECT_INFO.brand}</div>
    <h1>${PROJECT_INFO.name}</h1>
    <p>Where Nature Meets Investment — A <strong>${PROJECT_INFO.totalExtent}</strong> gated natural farming community and weekend farm villa retreat near Srisailam Highway, Hyderabad.</p>
    <p><strong>Title & Compliance:</strong> ${PROJECT_INFO.compliance}</p>

    <div class="summary">
      <div><strong>${PROJECT_INFO.totalExtent}</strong><span>Total Extent</span></div>
      <div><strong>2–5 Guntas</strong><span>Plot Sizes</span></div>
      <div><strong>9 Varieties</strong><span>Fruit Trees</span></div>
      <div><strong>30–40 ft</strong><span>Internal Roads</span></div>
    </div>

    <h2>Plot Configurations (1 Gunta = 121 Sq. Yds. / 1,089 Sq. Ft.)</h2>
    <table>
      <thead>
        <tr>
          <th>Configuration</th>
          <th>Sq. Yards</th>
          <th>Sq. Feet</th>
          <th>Recommended Villa</th>
        </tr>
      </thead>
      <tbody>${plotRows}</tbody>
    </table>

    <h2>Amenities & Highlights</h2>
    <ul>${amenityItems}</ul>

    <h2>Location Connectivity</h2>
    <table>
      <thead>
        <tr>
          <th>Landmark</th>
          <th style="text-align:right;">Distance / Drive Time</th>
        </tr>
      </thead>
      <tbody>${locationRows}</tbody>
    </table>

    <div class="footer">
      <strong>Corporate Office — ${PROJECT_INFO.brand}</strong><br />
      Phone: ${PROJECT_INFO.phone} &nbsp;|&nbsp; Email: ${PROJECT_INFO.email}<br />
      &copy; ${new Date().getFullYear()} ${PROJECT_INFO.brand}. All rights reserved.
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Rolling-Hills-Ranch-60-Acres-Brochure.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default {
  "name": "NadiNet",
  "industry": "INCIDENT CORRELATION / MITRA 21",
  "headline": "Hubungkan laporan. Percepat penanganan.",
  "desc": "Kelompokkan laporan Customer berdasarkan titik jaringan dan waktu, tanpa menebak penyebab.",
  "accent": "#087c83",
  "paper": "#f5f8fa",
  "ink": "#17263b",
  "result": "Incident Brief",
  "problem": "Laporan yang datang bersamaan bisa berkaitan, tetapi kesamaan gejala bukan bukti root cause.",
  "steps": [
    "Import laporan Customer",
    "Kelompokkan berdasarkan titik dan waktu",
    "Review bukti dan ekspor Incident Brief"
  ],
  "seed": {
    "window": 15,
    "rows": [
      {
        "report_id": "R01",
        "reported_at": "2026-12-04T09:00:00+07:00",
        "area": "Area simulasi",
        "network_point_id": "ODP-A",
        "symptom": "Koneksi putus"
      },
      {
        "report_id": "R02",
        "reported_at": "2026-12-04T09:02:00+07:00",
        "area": "Area simulasi",
        "network_point_id": "ODP-A",
        "symptom": "Koneksi putus"
      },
      {
        "report_id": "R03",
        "reported_at": "2026-12-04T09:04:00+07:00",
        "area": "Area simulasi",
        "network_point_id": "ODP-A",
        "symptom": "Koneksi putus"
      },
      {
        "report_id": "R04",
        "reported_at": "2026-12-04T09:07:00+07:00",
        "area": "Area simulasi",
        "network_point_id": "ODP-A",
        "symptom": "Koneksi putus"
      },
      {
        "report_id": "R05",
        "reported_at": "2026-12-04T09:10:00+07:00",
        "area": "Area simulasi",
        "network_point_id": "ODP-A",
        "symptom": "Koneksi putus"
      },
      {
        "report_id": "R06",
        "reported_at": "2026-12-04T09:05:00+07:00",
        "area": "Area simulasi",
        "network_point_id": "ODP-B",
        "symptom": "Koneksi putus"
      },
      {
        "report_id": "R07",
        "reported_at": "2026-12-04T09:12:00+07:00",
        "area": "Area simulasi",
        "network_point_id": "ODP-B",
        "symptom": "Koneksi putus"
      },
      {
        "report_id": "R08",
        "reported_at": "2026-12-04T09:08:00+07:00",
        "area": "Area simulasi",
        "network_point_id": "",
        "symptom": "Koneksi putus"
      }
    ]
  }
};

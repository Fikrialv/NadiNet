# NadiNet
Source: CASC master prompt v1.2 §5.3 and §3–6. Original PDF not attached. Engine uses synthetic fixture, inspect `src/config.mjs` and `src/engine.mjs`.

Fixture:
```json
{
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
```
Output: Incident Brief. No real decisions/actions.

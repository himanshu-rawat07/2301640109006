import React, { useState } from "react";
import { TextField, Button, Stack, Paper, Typography, List, ListItem, ListItemText } from "@mui/material";
import { createShortUrl } from "../api";

export default function ShortenerPage() {
  const [rows, setRows] = useState([{ url: "", validity: "", shortcode: "" }]);
  const [results, setResults] = useState([]);

  const updateField = (i, key, value) => {
    const copy = [...rows];
    copy[i][key] = value;
    setRows(copy);
  };

  const addRow = () => {
    if (rows.length < 5) setRows([...rows, { url: "", validity: "", shortcode: "" }]);
  };

  const submitAll = async () => {
    const created = [];
    for (const r of rows) {
      if (!r.url) continue;
      const res = await createShortUrl(r);
      created.push(res);
    }
    setResults(created);
  };

  return (
    <Stack spacing={2}>
      {rows.map((r, i) => (
        <Paper key={i} sx={{ p: 2 }}>
          <Typography>URL #{i + 1}</Typography>
          <TextField label="Original URL" value={r.url} onChange={e => updateField(i, "url", e.target.value)} fullWidth />
          <TextField label="Validity (minutes)" value={r.validity} onChange={e => updateField(i, "validity", e.target.value)} />
          <TextField label="Preferred Shortcode" value={r.shortcode} onChange={e => updateField(i, "shortcode", e.target.value)} />
        </Paper>
      ))}
      <Stack direction="row" spacing={2}>
        <Button variant="contained" onClick={addRow}>Add URL</Button>
        <Button variant="contained" onClick={submitAll}>Shorten</Button>
      </Stack>
      <Paper sx={{ p: 2 }}>
        <Typography>Results</Typography>
        <List>
          {results.map((r, i) => (
            <ListItem key={i}>
              <ListItemText primary={r.shortLink || r.error} secondary={r.expiry ? `Expires: ${new Date(r.expiry).toLocaleString()}` : null} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Stack>
  );
}

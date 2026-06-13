FAQ-style single-open disclosure list. The plus icon rotates into a cross when a row opens.

```jsx
<Accordion items={[
  { q: 'O diagnóstico realmente é gratuito?', a: 'Sim. Uma reunião de ~1 hora, sem compromisso.' },
  { q: 'Vocês oferecem suporte?', a: 'Sim, acompanhamento contínuo após a entrega.' },
]} />
```

Only one row is open at a time. Use `defaultOpen={0}` to open the first row on mount.

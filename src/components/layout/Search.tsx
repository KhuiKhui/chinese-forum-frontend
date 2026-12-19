import OutlinedInput from '@mui/material/OutlinedInput';

export default function Search() {
  return (
    <OutlinedInput
      placeholder="Search…"
      inputProps={{ 'aria-label': 'search' }}
      className="absolute top-1/2 left-1/2 h-[60%] w-1/2 -translate-1/2 bg-slate-200 p-1 hover:bg-slate-300"
    />
  );
}

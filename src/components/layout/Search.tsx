import OutlinedInput from '@mui/material/OutlinedInput';

export default function Search() {
  return (
    <OutlinedInput
      placeholder="Search…"
      inputProps={{ 'aria-label': 'search' }}
      className="relative mx-auto h-[60%] w-1/2 bg-slate-200 p-1 hover:bg-slate-300"
    />
  );
}

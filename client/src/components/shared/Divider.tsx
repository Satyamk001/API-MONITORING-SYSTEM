interface DividerProps {
  className?: string;
}

function Divider({ className = '' }: DividerProps) {
  return <div className={['border-t border-border', className].join(' ')} />;
}

export default Divider;

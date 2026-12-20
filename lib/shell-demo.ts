const files: Record<string, string> = {
  'README.txt': 'minishell browser demo\nTry echo hello | wc -c\n',
  'notes.txt': 'fork creates processes\ndup2 connects descriptors\nwaitpid collects status\n',
};

export function runShellDemo(command: string): string {
  // This intentionally supports a small command subset, not a POSIX shell parser.
  const pipeline: string[][] = [[]];
  let word = '';
  let quote = '';
  let started = false;
  const flush = () => {
    if (started) pipeline[pipeline.length - 1].push(word);
    word = ''; started = false;
  };
  for (const char of command) {
    if (quote) {
      if (char === quote) quote = '';
      else word += char;
    } else if (char === '"' || char === "'") {
      quote = char; started = true;
    } else if (char === '|') {
      flush(); pipeline.push([]);
    } else if (/\s/.test(char)) flush();
    else if (';&<>`$\\'.includes(char)) return 'demo: expansions, redirects, and command lists are not supported.\n';
    else { word += char; started = true; }
  }
  if (quote) return 'demo: unclosed quote.\n';
  flush();
  if (pipeline.some(args => !args.length)) return 'demo: expected a command on each side of the pipe.\n';

  let output = '';
  for (const [name, ...args] of pipeline) {
    switch (name) {
      case 'help':
        output = 'echo [-n] text · pwd · ls · whoami\ncat [README.txt | notes.txt] · wc [-c | -w | -l]\nclear · help\nUse | to pipe output. Single and double quotes group text.\nThis demo has a virtual workspace; it does not run the C binary.\n'; break;
      case 'echo':
        output = (args[0] === '-n' ? args.slice(1) : args).join(' ') + (args[0] === '-n' ? '' : '\n'); break;
      case 'pwd': case 'ls': case 'whoami':
        if (args.length) return `demo: ${name} takes no arguments.\n`;
        output = name === 'pwd' ? '/demo/minishell\n' : name === 'ls' ? Object.keys(files).join('\n') + '\n' : 'visitor\n'; break;
      case 'cat':
        if (args.length) {
          if (args.some(file => !Object.hasOwn(files, file))) return 'cat: file not found in the demo workspace.\n';
          output = args.map(file => files[file]).join('');
        }
        break;
      case 'wc': {
        if (args.length > 1 || (args.length === 1 && !['-c', '-w', '-l'].includes(args[0]))) return 'demo: use wc, wc -c, wc -w, or wc -l.\n';
        const counts = { '-c': new TextEncoder().encode(output).length, '-w': output.trim() ? output.trim().split(/\s+/).length : 0, '-l': output.split('\n').length - 1 };
        output = (args.length ? counts[args[0] as keyof typeof counts] : `${counts['-l']} ${counts['-w']} ${counts['-c']}`) + '\n'; break;
      }
      default: return `${name}: command not supported in this demo. Type help.\n`;
    }
  }
  return output;
}

// External publication control: preserve released source and guard child validation processes.
import './test/package-network-deny.mjs';
import childProcess from 'node:child_process';
import {syncBuiltinESMExports} from 'node:module';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const spawn = childProcess.spawnSync;
const guard = pathToFileURL(path.resolve('scripts/test/package-network-deny.mjs')).href;
const bootstrap = "import socket,subprocess,os,runpy,sys\ndef deny(*a,**k): raise RuntimeError('NEXFLOW-PUBLIC-SOURCE-EFFECT-DENIED')\nsocket.socket=socket.create_connection=socket.getaddrinfo=deny\nsubprocess.Popen=os.system=deny\n";
childProcess.spawnSync = (executable,args,options) => {
  if(executable === process.execPath) args = ['--import',guard,...args];
  else if(/python(?:[0-9.]*)?(?:\.exe)?$/iu.test(executable)) {
    const index=args.findIndex(value=>value==='-c'||!value.startsWith('-'));
    if(args[index]==='-c') args=[...args.slice(0,index+1),bootstrap+args[index+1],...args.slice(index+2)];
    else args=[...args.slice(0,index),'-c',bootstrap+"entry=sys.argv[1];sys.argv=sys.argv[1:];runpy.run_path(entry,run_name='__main__')",...args.slice(index)];
  }
  return spawn(executable,args,options);
};
syncBuiltinESMExports();

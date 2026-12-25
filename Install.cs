using System;
using System.Diagnostics;
using System.IO;
using System.Windows.Forms;
using System.Threading;
class Install {
 [STAThread] static void Main(string[] args){
  string stage=AppDomain.CurrentDomain.BaseDirectory.TrimEnd('\\');
  if(!Path.GetFileName(stage).StartsWith(".EarDesk-")||args.Length!=1)return;
  string app=Path.Combine(Directory.GetParent(stage).FullName,"app");
  string backup=Path.Combine(stage,"previous"),next=Path.Combine(stage,"app");
  string exe=Path.Combine(app,"EarDesk.exe");
  try{
   if(!File.Exists(Path.Combine(next,"EarDesk.exe")))return;
   try{using(var p=Process.GetProcessById(Int32.Parse(args[0])))if(!p.WaitForExit(20000))throw new IOException();}
   catch(ArgumentException){}
   for(int i=0;;i++){
    try{Directory.Move(app,backup);break;}
    catch(IOException){if(i>=30)throw;Thread.Sleep(250);}
   }
   try{
    Directory.Move(next,app);
    Process.Start(new ProcessStartInfo(exe){WorkingDirectory=app,UseShellExecute=false});
   }catch{
    if(Directory.Exists(app))Directory.Move(app,next);
    Directory.Move(backup,app);
    throw;
   }
  }catch(Exception e){
   MessageBox.Show("Update failed / Aktualizacja nie powiodła się\n"+e.Message,"Ear Desk");
  }
 }
}

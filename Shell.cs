using System;
using System.IO;
using System.Windows.Forms;
using System.Diagnostics;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Win32;

partial class Desktop {
 const string RunKey=@"Software\Microsoft\Windows\CurrentVersion\Run";
 const string PreferenceKey=@"Software\ENSTERRR\EarDesk";
 readonly NotifyIcon tray=new NotifyIcon();
 readonly ContextMenuStrip menu=new ContextMenuStrip();
 readonly ToolStripMenuItem power=new ToolStripMenuItem();
 readonly ToolStripMenuItem show=new ToolStripMenuItem();
 readonly ToolStripMenuItem quit=new ToolStripMenuItem();
 bool exiting,polish,notifications=true,online,updating;
 string battery="";
 int low;
 string T(string en,string pl){return polish?pl:en;}
 string StartupCommand {get{return "\""+Application.ExecutablePath+"\" --tray";}}
 bool AutoStart {
  get {using(var k=Registry.CurrentUser.OpenSubKey(RunKey))return k!=null && String.Equals(k.GetValue("EarDesk") as string,StartupCommand,StringComparison.OrdinalIgnoreCase);}
  set {using(var k=Registry.CurrentUser.CreateSubKey(RunKey)){
   if(value)k.SetValue("EarDesk",StartupCommand);
   else if(AutoStart)k.DeleteValue("EarDesk",false);
  }}
 }
 void Restore(){
  Show();if(WindowState==FormWindowState.Minimized)WindowState=FormWindowState.Normal;
  Activate();BringToFront();
 }
 void RefreshTray(){
  power.Text=online?battery:T("Not connected","Brak połączenia");
  tray.Text="Ear Desk · "+power.Text;
  show.Text=T("Open Ear Desk","Otwórz Ear Desk");
  quit.Text=T("Exit","Zakończ");
 }
 void SetupTray(){
  using(var k=Registry.CurrentUser.OpenSubKey(PreferenceKey))
   if(k!=null)notifications=!Object.Equals(k.GetValue("Notifications"),0);
  power.Enabled=false;
  menu.Items.Add(show);menu.Items.Add(power);menu.Items.Add(new ToolStripSeparator());menu.Items.Add(quit);
  show.Click+=delegate{Restore();};
  quit.Click+=delegate{exiting=true;Close();};
  tray.Icon=Icon;tray.ContextMenuStrip=menu;
  tray.MouseClick+=(s,e)=>{if(e.Button==MouseButtons.Left)Restore();};
  tray.BalloonTipClicked+=delegate{Restore();};
  RefreshTray();tray.Visible=true;
  FormClosing+=(s,e)=>{
   if(!exiting && e.CloseReason==CloseReason.UserClosing){e.Cancel=true;Hide();return;}
   exiting=true;Stop();
  };
  FormClosed+=delegate{tray.Visible=false;tray.Dispose();menu.Dispose();};
  Shown+=delegate{if(Array.IndexOf(Environment.GetCommandLineArgs(),"--tray")>=0)Hide();};
 }
 void Notify(string text){
  if(notifications && !exiting)tray.ShowBalloonTip(5000,"Ear Desk",text,ToolTipIcon.Info);
 }
 void ResetPower(){
  online=false;battery="";low=0;if(!exiting)RefreshTray();
 }
 void Battery(string data){
  if(radio==null)return;
  string[] parts=data.Split(',');
  if(parts.Length!=1 && parts.Length!=3)return;
  string[] keys=parts.Length==1?new[]{T("Headphones","Słuchawki")}:new[]{"L",T("Case","Etui"),T("R","P")};
  bool warn=false;
  for(int i=0;i<parts.Length;i++){
   int n;int bit=1<<i;
   if(!Int32.TryParse(parts[i],out n)||n<0||n>100){parts[i]=keys[i]+" —";continue;}
   parts[i]=keys[i]+" "+n+"%";
   if(n>25)low&=~bit;
   if(n<=20 && (low&bit)==0){warn=true;low|=bit;}
  }
  bool first=!online;online=true;battery=String.Join("  ·  ",parts);RefreshTray();
  if(warn)Notify(T("Low battery","Niski poziom baterii")+"\n"+battery);
  else if(first)Notify(T("Connected","Połączono")+"\n"+battery);
 }
 string updateState="idle";
 Release candidate;
 void Preferences(){
  Post("prefs "+json.Serialize(new{startup=AutoStart,notifications=notifications,state=updateState,
   version=Application.ProductVersion,latest=candidate==null?"":candidate.tag_name}));
 }
 async Task Settings(string cmd){
  try{
   if(cmd=="pl"||cmd=="en"){polish=cmd=="pl";RefreshTray();}
   if(cmd.StartsWith("startup "))AutoStart=cmd=="startup on";
   if(cmd.StartsWith("alerts ")){
    bool enabled=cmd=="alerts on";
    using(var key=Registry.CurrentUser.CreateSubKey(PreferenceKey))key.SetValue("Notifications",enabled?1:0);
    notifications=enabled;
   }
   if(!updating && (cmd=="check"||cmd=="install" && candidate!=null)){
    updating=true;
    try{
     if(cmd=="check"){
      candidate=null;updateState="checking";Preferences();
      candidate=await Task.Run(()=>Release.Latest());
      updateState=candidate==null?"current":"available";
     }else{
      updateState="downloading";Preferences();
      string helper=await Task.Run(()=>candidate.Prepare(Application.StartupPath));
      if(exiting)return;
      Process.Start(new ProcessStartInfo(helper,Process.GetCurrentProcess().Id.ToString()){UseShellExecute=false,WorkingDirectory=Path.GetDirectoryName(helper)});
      exiting=true;Close();return;
     }
    }catch(Exception){updateState="error";candidate=null;}
    finally{updating=false;}
   }
   if(!exiting)Preferences();
  }catch(Exception){if(!exiting)Post("prefsError");}
 }
}

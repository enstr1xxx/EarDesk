using System;
using System.IO;
using System.Text;
using System.Drawing;
using System.Windows.Forms;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
[assembly:System.Reflection.AssemblyTitle("Ear Desk")]
[assembly:System.Reflection.AssemblyProduct("Ear Desk")]
[assembly:System.Reflection.AssemblyCompany("ENSTERRR")]
[assembly:System.Reflection.AssemblyVersion("1.1.0.0")]
class Desktop:Form {
 [System.Runtime.InteropServices.DllImport("dwmapi.dll")] static extern int DwmSetWindowAttribute(IntPtr h,int id,ref int value,int size);
 protected override void OnHandleCreated(EventArgs e){base.OnHandleCreated(e);int on=1;DwmSetWindowAttribute(Handle,20,ref on,4);}
 const string Root="https://ear.local/";
 WebView2 web=new WebView2();
 Radio radio;
 JavaScriptSerializer json=new JavaScriptSerializer();
 Task queue=Task.FromResult(0);
 [System.Runtime.InteropServices.DllImport("user32.dll")] static extern bool SetProcessDPIAware();
 [STAThread] static void Main(){
  SetProcessDPIAware();Application.EnableVisualStyles();Application.Run(new Desktop());
 }
 Desktop(){
  Text="Ear Desk"; Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
  StartPosition=FormStartPosition.CenterScreen;
  var screen=Screen.PrimaryScreen.WorkingArea;
  Width=Math.Min(screen.Width,1190); Height=Math.Min(screen.Height,880);
  MinimumSize=new Size(650,560);
  BackColor=Color.FromArgb(24,24,24);
  web.DefaultBackgroundColor=BackColor; web.Dock=DockStyle.Fill;Controls.Add(web);
  FormClosing+=delegate{Stop();}; Shown+=LoadView;
 }
 void Stop(){if(radio!=null){radio.Dispose();radio=null;}}
 async void LoadView(object sender,EventArgs e){
  try{
   string profile=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"EarDesk","Profile");
   var env=await CoreWebView2Environment.CreateAsync(null,profile);
   await web.EnsureCoreWebView2Async(env);
   var core=web.CoreWebView2;
   core.Settings.AreDefaultContextMenusEnabled=false;
   core.Settings.AreDevToolsEnabled=false;
   core.Settings.AreBrowserAcceleratorKeysEnabled=false;
   core.Settings.IsStatusBarEnabled=false;
   core.SetVirtualHostNameToFolderMapping("ear.local",Path.Combine(Application.StartupPath,"ui"),CoreWebView2HostResourceAccessKind.DenyCors);
   core.NavigationStarting+=(s,a)=>{if(!a.Uri.StartsWith(Root,StringComparison.Ordinal)){a.Cancel=true;return;}Stop();};
   core.NewWindowRequested+=(s,a)=>{a.Handled=true;};
   core.WebMessageReceived+=Message;
   core.Navigate(Root+"index.html");
  }catch(Exception err){MessageBox.Show("Check Microsoft Edge WebView2 Runtime.\n"+err.Message,Text);Close();}
 }
 void Post(string msg){if(!IsDisposed && !Disposing)web.CoreWebView2.PostWebMessageAsString(msg);}
 async void Message(object sender,CoreWebView2WebMessageReceivedEventArgs e){
  if(!e.Source.StartsWith(Root,StringComparison.Ordinal))return;
  var msg=e.TryGetWebMessageAsString();
  if(msg=="list"){Post("list "+json.Serialize(Radio.Devices()));return;}
  if(msg=="settings"){System.Diagnostics.Process.Start("ms-settings:bluetooth");return;}
  if(msg=="close"){Stop();return;}
  if(msg.StartsWith("open ")){
   Stop();var r=radio=new Radio();
   try{
    await Task.Run(()=>r.Open(msg.Substring(5)));
    if(radio!=r)return;
    Post("open");
    while(radio==r){
     byte[] data=await Task.Run(()=>r.Read());
     if(radio==r)Post("rx "+Convert.ToBase64String(data));
    }
   }catch(Exception error){if(radio==r){Stop();Post("fail "+error.Message);}}
  }else if(msg.StartsWith("tx ") && radio!=null){
   var r=radio;
   try{
    byte[] data=Convert.FromBase64String(msg.Substring(3));
    await (queue=queue.ContinueWith(t=>r.Write(data),TaskScheduler.Default));
    if(radio==r)Post("sent");
   }catch(Exception error){if(radio==r){Stop();Post("fail "+error.Message);}}
  }
 }
}





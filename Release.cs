using System;
using System.IO;
using System.Net;
using System.IO.Compression;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using System.Web.Script.Serialization;

public class Release {
 public class Asset {
  public string name {get;set;}
  public string digest {get;set;}
  public long size {get;set;}
 }
 public string tag_name {get;set;}
 public Asset[] assets {get;set;}
 const string Repo="enstr1xxx/EarDesk";
 static WebClient Client(){
  ServicePointManager.SecurityProtocol=SecurityProtocolType.Tls12;
  var c=new WebClient();
  c.Headers["User-Agent"]="EarDesk-Windows";
  return c;
 }
 public static Release Latest(){
  using(var c=Client()){
   var r=new JavaScriptSerializer().Deserialize<Release>(c.DownloadString("https://api.github.com/repos/"+Repo+"/releases/latest"));
   if(!Regex.IsMatch(r.tag_name,@"^v\d+\.\d+(\.\d+){0,2}$"))throw new InvalidDataException();
   Version v=new Version(r.tag_name.Substring(1));
   var normalized=new Version(v.Major,v.Minor,Math.Max(0,v.Build),Math.Max(0,v.Revision));
   return normalized>typeof(Release).Assembly.GetName().Version?r:null;
  }
 }
 public string Prepare(string app){
  var asset=Array.Find(assets,a=>a.name=="EarDesk-"+tag_name+"-Windows-x64.zip");
  if(asset==null||asset.size<=0||asset.size>536870912||!Regex.IsMatch(asset.digest??"","^sha256:[a-f0-9]{64}$"))throw new InvalidDataException();
  string stage=Path.Combine(Directory.GetParent(app).FullName,".EarDesk-"+Guid.NewGuid().ToString("N"));
  Directory.CreateDirectory(stage);
  string zip=Path.Combine(stage,"release.zip");
  using(var c=Client())c.DownloadFile("https://github.com/"+Repo+"/releases/download/"+tag_name+"/"+asset.name,zip);
  Unpack(zip,stage,asset);
  File.Delete(zip);
  string helper=Path.Combine(stage,"Install.exe");
  File.Copy(Path.Combine(app,"Install.exe"),helper);
  return helper;
 }
 public static void Unpack(string zip,string stage,Asset asset){
  using(var input=File.OpenRead(zip))
  using(var sha=SHA256.Create()){
   string digest="sha256:"+BitConverter.ToString(sha.ComputeHash(input)).Replace("-","").ToLowerInvariant();
   if(input.Length!=asset.size||digest!=asset.digest)throw new InvalidDataException();
   input.Position=0;
   string root=Path.GetFullPath(Path.Combine(stage,"app"))+Path.DirectorySeparatorChar;
   long total=0;
   using(var archive=new ZipArchive(input,ZipArchiveMode.Read)){
    foreach(var item in archive.Entries){
     string n=item.FullName.Replace('\\','/');
     if(!n.StartsWith("EarDesk/app/",StringComparison.Ordinal)||n.EndsWith("/"))continue;
     string rel=n.Substring("EarDesk/app/".Length);
     string dest=Path.GetFullPath(Path.Combine(root,rel));
     if(rel.Contains(":")||!dest.StartsWith(root,StringComparison.OrdinalIgnoreCase)||item.Length>1073741824-total)throw new InvalidDataException();
     total+=item.Length;
     Directory.CreateDirectory(Path.GetDirectoryName(dest));
     item.ExtractToFile(dest,false);
    }
   }
   foreach(string file in new[]{"EarDesk.exe","Install.exe",@"ui\index.html",@"ui\panel.js","Microsoft.Web.WebView2.Core.dll","Microsoft.Web.WebView2.WinForms.dll","WebView2Loader.dll"})
    if(!File.Exists(Path.Combine(root,file)))throw new InvalidDataException();
  }
 }
}

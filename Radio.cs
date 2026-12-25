using System;
using System.Net.Sockets;
using System.Collections.Generic;
using Microsoft.Win32;
using System.Text;
using System.Runtime.InteropServices;
using System.Threading;
using System.IO;
public sealed class Radio : IDisposable {
 [DllImport("ws2_32.dll")] static extern IntPtr socket(int family,int type,int proto);
 [DllImport("ws2_32.dll")] static extern int connect(IntPtr s,byte[] addr,int len);
 [DllImport("ws2_32.dll")] static extern int recv(IntPtr s,byte[] buf,int len,int flags);
 [DllImport("ws2_32.dll")] static extern int send(IntPtr s,byte[] buf,int len,int flags);
 [DllImport("ws2_32.dll")] static extern int shutdown(IntPtr s,int how);
 [DllImport("ws2_32.dll")] static extern int closesocket(IntPtr s);
 [DllImport("ws2_32.dll")] static extern int WSAGetLastError();
 IntPtr handle=new IntPtr(-1);
 readonly object gate=new object();
 bool stopped;
 public static Dictionary<string,string> Devices(){
  var list=new Dictionary<string,string>();
  using(var root=Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\BTHPORT\Parameters\Devices")){
   if(root!=null) foreach(string id in root.GetSubKeyNames()){
    try{using(var key=root.OpenSubKey(id)){
      byte[] name=key.GetValue("Name") as byte[];
      if(name!=null && id.Length==12) list[id]=Encoding.UTF8.GetString(name).TrimEnd('\0');
    }}catch(Exception){}
   }
  }
  return list;
 }
 public string FastPairId(string id){
  Open(id,"df21fe2c-2515-4fdb-8886-f12c4d67927c");
  var bytes=new List<byte>();
  while(bytes.Count<16384){
   bytes.AddRange(Read());
   while(bytes.Count>=4){
    int len=bytes[2]*256+bytes[3];
    if(len>4096)return null;
    if(bytes.Count<4+len)break;
    // Fast Pair Message Stream, Device Information / Model ID.
    if(bytes[0]==3 && bytes[1]==1 && len==3)
     return BitConverter.ToString(bytes.ToArray(),4,3).Replace("-","");
    bytes.RemoveRange(0,4+len);
   }
  }
  return null;
 }
 public void Open(string id,string service="aeac4a03-dff5-498f-843a-34487cf133eb"){
  if(!Devices().ContainsKey(id))throw new IOException("Brak urządzenia w Windows");
  using(var init=new Socket(AddressFamily.InterNetwork,SocketType.Stream,ProtocolType.Tcp)){}
  byte[] address=new byte[30]; address[0]=32;
  BitConverter.GetBytes(Convert.ToUInt64(id,16)).CopyTo(address,2);
  new Guid(service).ToByteArray().CopyTo(address,10);
  lock(gate){
   if(stopped)throw new IOException();
   handle=socket(32,1,3);
   if(handle.ToInt64()==-1)throw new SocketException(WSAGetLastError());
  }
  if(connect(handle,address,30)!=0)throw new SocketException(WSAGetLastError());
 }
 public byte[] Read(){
  var data=new byte[4096]; int n=recv(handle,data,data.Length,0);
  if(n<=0)throw new IOException("Utracono połączenie");
  Array.Resize(ref data,n);return data;
 }
 public void Write(byte[] data){
  if(data.Length<10||data[0]!=85||data[1]!=96||data[2]!=1||data.Length!=10+BitConverter.ToUInt16(data,5))throw new IOException("Błędna ramka");
  while(data.Length>0){
   int n=send(handle,data,data.Length,0); if(n<=0)throw new IOException("Błąd wysyłania");
   if(n==data.Length)return;
   data=new List<byte>(data).GetRange(n,data.Length-n).ToArray();
  }
 }
 public void Dispose(){
  lock(gate){if(stopped)return;stopped=true;
   if(handle.ToInt64()!=-1){shutdown(handle,2);closesocket(handle);handle=new IntPtr(-1);}
  }
 }
}

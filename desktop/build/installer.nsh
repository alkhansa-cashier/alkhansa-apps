; بعد التثبيت/التحديث: تحديث كاش الأيقونات مشان أيقونة سطح المكتب تتغيّر للجديدة
!macro customInstall
  nsExec::Exec '"$SYSDIR\ie4uinit.exe" -show'
  nsExec::Exec '"$SYSDIR\ie4uinit.exe" -ClearIconCache'
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0x0000, p 0, p 0)'
!macroend

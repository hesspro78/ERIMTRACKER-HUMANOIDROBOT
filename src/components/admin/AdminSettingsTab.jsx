import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { TabsContent } from '@/components/ui/tabs';
import { toast } from '@/components/ui/use-toast';
import { useAuth } from '@/hooks/useAuth.jsx';
import { useAppSettings } from '@/contexts/AppSettingsContext';
import { Save, Image as ImageIcon, KeyRound, ImagePlus, MessageSquare, Timer, Video, Monitor } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const AdminSettingsTab = () => {
  const { user, updateUserInContext } = useAuth();
  const {
    appName, setAppName,
    appLogo, setAppLogo,
    clockingBackground, setClockingBackground,
    videoBackground, setVideoBackground,
    backgroundType, setBackgroundType,
    clockInMessage, setClockInMessage,
    clockOutMessage, setClockOutMessage,
    notificationDuration, setNotificationDuration,
    robotAnimationEnabled, setRobotAnimationEnabled,
    robotAnimationDuration, setRobotAnimationDuration
  } = useAppSettings();

  const [adminCredentials, setAdminCredentials] = useState({ email: '', password: '', confirmPassword: '' });
  const [tempAppName, setTempAppName] = useState(appName);
  const [tempAppLogo, setTempAppLogo] = useState(appLogo);
  const [logoPreview, setLogoPreview] = useState(appLogo);
  const [tempClockingBackground, setTempClockingBackground] = useState(clockingBackground);
  const [backgroundPreview, setBackgroundPreview] = useState(clockingBackground);
  const [tempVideoBackground, setTempVideoBackground] = useState(videoBackground);
  const [videoPreview, setVideoPreview] = useState(videoBackground);
  const [tempBackgroundType, setTempBackgroundType] = useState(backgroundType);
  const [tempClockInMessage, setTempClockInMessage] = useState(clockInMessage);
  const [tempClockOutMessage, setTempClockOutMessage] = useState(clockOutMessage);
  const [tempNotificationDuration, setTempNotificationDuration] = useState(notificationDuration);
  const [tempRobotAnimationEnabled, setTempRobotAnimationEnabled] = useState(robotAnimationEnabled);
  const [tempRobotAnimationDuration, setTempRobotAnimationDuration] = useState(robotAnimationDuration);

  useEffect(() => {
    if (user) {
      setAdminCredentials(prev => ({ ...prev, email: user.email }));
    }
    setTempAppName(appName);
    setTempAppLogo(appLogo);
    setLogoPreview(appLogo);
    setTempClockingBackground(clockingBackground);
    setBackgroundPreview(clockingBackground);
    setTempVideoBackground(videoBackground);
    setVideoPreview(videoBackground);
    setTempBackgroundType(backgroundType);
    setTempClockInMessage(clockInMessage);
    setTempClockOutMessage(clockOutMessage);
    setTempNotificationDuration(notificationDuration);
    setTempRobotAnimationEnabled(robotAnimationEnabled);
    setTempRobotAnimationDuration(robotAnimationDuration);
  }, [user, appName, appLogo, clockingBackground, videoBackground, backgroundType, clockInMessage, clockOutMessage, notificationDuration, robotAnimationEnabled, robotAnimationDuration]);

  const handleAdminCredentialsChange = (e) => {
    setAdminCredentials({ ...adminCredentials, [e.target.name]: e.target.value });
  };

  const handleUpdateAdminCredentials = () => {
    if (adminCredentials.password !== adminCredentials.confirmPassword) {
      toast({ title: "Erreur", description: "Les mots de passe ne correspondent pas.", variant: "destructive" });
      return;
    }
    if (!adminCredentials.email || !adminCredentials.password) {
      toast({ title: "Erreur", description: "L'email et le mot de passe sont requis.", variant: "destructive" });
      return;
    }

    if(user){
      const updatedUser = { 
        ...user, 
        email: adminCredentials.email, 
        password: adminCredentials.password 
      };
      updateUserInContext(updatedUser);
      toast({ title: "Succès", description: "Identifiants administrateur mis à jour." });
      setAdminCredentials(prev => ({ ...prev, password: '', confirmPassword: '' }));
    } else {
       toast({ title: "Erreur", description: "Utilisateur admin non trouvé ou session expirée.", variant: "destructive" });
    }
  };

  const handleAppNameChange = (e) => {
    setTempAppName(e.target.value);
  };

  const handleAppLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
        setTempAppLogo(reader.result); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClockingBackgroundChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBackgroundPreview(reader.result);
        setTempClockingBackground(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoBackgroundChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideoPreview(reader.result);
        setTempVideoBackground(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleUpdateAppSettings = () => {
    setAppName(tempAppName);
    setAppLogo(tempAppLogo);
    setClockingBackground(tempClockingBackground);
    setVideoBackground(tempVideoBackground);
    setBackgroundType(tempBackgroundType);
    setClockInMessage(tempClockInMessage);
    setClockOutMessage(tempClockOutMessage);
    setNotificationDuration(tempNotificationDuration);
    toast({ title: "Succès", description: "Paramètres de l'application mis à jour." });
  };

  return (
    <TabsContent value="settings" className="space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Paramètres de l'Application</h2>

      <Card className="glass-effect border-gradient">
        <CardHeader>
          <CardTitle className="flex items-center text-foreground"><KeyRound className="mr-2 h-5 w-5 text-purple-400" />Modifier les identifiants Admin</CardTitle>
          <CardDescription>Mettez à jour l'email et le mot de passe de l'administrateur.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="admin-email" className="text-muted-foreground">Email Administrateur</Label>
            <Input id="admin-email" name="email" type="email" value={adminCredentials.email} onChange={handleAdminCredentialsChange} className="bg-background/70 border-muted-foreground/30 text-foreground placeholder-muted-foreground/50"/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="admin-password" className="text-muted-foreground">Nouveau mot de passe</Label>
            <Input id="admin-password" name="password" type="password" value={adminCredentials.password} onChange={handleAdminCredentialsChange} className="bg-background/70 border-muted-foreground/30 text-foreground placeholder-muted-foreground/50"/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="admin-confirm-password" className="text-muted-foreground">Confirmer le nouveau mot de passe</Label>
            <Input id="admin-confirm-password" name="confirmPassword" type="password" value={adminCredentials.confirmPassword} onChange={handleAdminCredentialsChange} className="bg-background/70 border-muted-foreground/30 text-foreground placeholder-muted-foreground/50"/>
          </div>
          <Button onClick={handleUpdateAdminCredentials} className="gradient-purple w-full sm:w-auto">
            <Save className="mr-2 h-4 w-4" />
            Mettre à jour les identifiants
          </Button>
        </CardContent>
      </Card>

      <Card className="glass-effect border-gradient">
        <CardHeader>
          <CardTitle className="flex items-center text-foreground"><ImageIcon className="mr-2 h-5 w-5 text-green-400" />Personnaliser l'Application</CardTitle>
          <CardDescription>Changez le nom et le logo de l'application.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="app-name" className="text-muted-foreground">Nom de l'application</Label>
            <Input id="app-name" value={tempAppName} onChange={handleAppNameChange} className="bg-background/70 border-muted-foreground/30 text-foreground placeholder-muted-foreground/50"/>
          </div>
          <div className="space-y-2">
            <Label htmlFor="app-logo" className="text-muted-foreground">Logo de l'application (SVG, PNG, JPG)</Label>
            <Input id="app-logo" type="file" accept=".svg,.png,.jpg,.jpeg" onChange={handleAppLogoChange} className="file:text-purple-400 file:font-semibold hover:file:bg-purple-500/10 bg-background/70 border-muted-foreground/30 text-foreground"/>
            {logoPreview && (
              <div className="mt-2 p-2 border border-dashed border-muted-foreground/50 rounded-md inline-block">
                <p className="text-xs text-muted-foreground mb-1">Aperçu du logo :</p>
                <img-replace src={logoPreview} alt="Aperçu du logo" className="h-16 w-16 object-contain rounded-sm"/>
              </div>
            )}
          </div>
          <Button onClick={handleUpdateAppSettings} className="gradient-green w-full sm:w-auto">
            <Save className="mr-2 h-4 w-4" />
            Mettre à jour l'application
          </Button>
        </CardContent>
      </Card>

      <Card className="glass-effect border-gradient">
        <CardHeader>
          <CardTitle className="flex items-center text-foreground"><Monitor className="mr-2 h-5 w-5 text-cyan-400" />Gestion de l'Arrière-plan</CardTitle>
          <CardDescription>Choisissez le type d'arrière-plan pour l'interface de pointage.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="background-type" className="text-muted-foreground">Type d'arrière-plan</Label>
            <Select value={tempBackgroundType} onValueChange={setTempBackgroundType}>
              <SelectTrigger className="bg-background/70 border-muted-foreground/30 text-foreground">
                <SelectValue placeholder="Sélectionner le type d'arrière-plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="robot">🤖 Robot AURA Animé</SelectItem>
                <SelectItem value="image">🖼️ Image statique</SelectItem>
                <SelectItem value="video">🎥 Vidéo/GIF animé</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {tempBackgroundType === 'image' && (
            <div className="space-y-2">
              <Label htmlFor="clocking-background" className="text-muted-foreground">Image d'arrière-plan (JPG, PNG)</Label>
              <Input id="clocking-background" type="file" accept=".jpg,.jpeg,.png" onChange={handleClockingBackgroundChange} className="file:text-blue-400 file:font-semibold hover:file:bg-blue-500/10 bg-background/70 border-muted-foreground/30 text-foreground"/>
              {backgroundPreview && (
                <div className="mt-2 p-2 border border-dashed border-muted-foreground/50 rounded-md inline-block">
                  <p className="text-xs text-muted-foreground mb-1">Aperçu de l'image :</p>
                  <img src={backgroundPreview} alt="Aperçu de l'arrière-plan" className="h-24 w-auto max-w-full object-cover rounded-sm"/>
                </div>
              )}
            </div>
          )}

          {tempBackgroundType === 'video' && (
            <div className="space-y-2">
              <Label htmlFor="video-background" className="text-muted-foreground">Vidéo d'arrière-plan (MP4, WebM, GIF)</Label>
              <Input id="video-background" type="file" accept=".mp4,.webm,.gif" onChange={handleVideoBackgroundChange} className="file:text-purple-400 file:font-semibold hover:file:bg-purple-500/10 bg-background/70 border-muted-foreground/30 text-foreground"/>
              {videoPreview && (
                <div className="mt-2 p-2 border border-dashed border-muted-foreground/50 rounded-md inline-block">
                  <p className="text-xs text-muted-foreground mb-1">Aperçu de la vidéo :</p>
                  <video src={videoPreview} controls className="h-24 w-auto max-w-full object-cover rounded-sm" muted />
                </div>
              )}
            </div>
          )}

          {tempBackgroundType === 'robot' && (
            <div className="p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-lg border border-indigo-500/20">
              <p className="text-sm text-muted-foreground">
                🤖 Le robot AURA futuriste sera affiché en arrière-plan avec des animations fluides,
                des effets néon et un style cyberpunk moderne.
              </p>
            </div>
          )}

          <Button onClick={handleUpdateAppSettings} className="gradient-blue w-full sm:w-auto">
            <Save className="mr-2 h-4 w-4" />
            Mettre à jour l'arrière-plan
          </Button>
        </CardContent>
      </Card>

      <Card className="glass-effect border-gradient">
        <CardHeader>
          <CardTitle className="flex items-center text-foreground"><MessageSquare className="mr-2 h-5 w-5 text-orange-400" />Messages de Confirmation de Pointage</CardTitle>
          <CardDescription>Personnalisez les messages affichés après un pointage d'entrée ou de sortie.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="clock-in-message" className="text-muted-foreground">Message de confirmation d'entrée</Label>
            <Input 
              id="clock-in-message" 
              value={tempClockInMessage} 
              onChange={(e) => setTempClockInMessage(e.target.value)} 
              placeholder="👋 Bonjour {employee_name} ! ✅ Pointage d’entrée à {timestamp}. Bonne journée !"
              className="bg-background/70 border-muted-foreground/30 text-foreground placeholder-muted-foreground/50"
            />
            <p className="text-xs text-muted-foreground">Variables disponibles : <code>{`{employee_name}`}</code>, <code>{`{timestamp}`}</code></p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="clock-out-message" className="text-muted-foreground">Message de confirmation de sortie</Label>
            <Input 
              id="clock-out-message" 
              value={tempClockOutMessage} 
              onChange={(e) => setTempClockOutMessage(e.target.value)} 
              placeholder="👋 Au revoir {employee_name} ! ✅ Sortie enregistrée à {timestamp}. Merci pour aujourd’hui !"
              className="bg-background/70 border-muted-foreground/30 text-foreground placeholder-muted-foreground/50"
            />
            <p className="text-xs text-muted-foreground">Variables disponibles : <code>{`{employee_name}`}</code>, <code>{`{timestamp}`}</code></p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="notification-duration" className="text-muted-foreground">Durée d'affichage de la notification (ms)</Label>
            <Input 
              id="notification-duration" 
              type="number"
              value={tempNotificationDuration} 
              onChange={(e) => setTempNotificationDuration(Number(e.target.value))} 
              placeholder="3000"
              className="bg-background/70 border-muted-foreground/30 text-foreground placeholder-muted-foreground/50"
            />
            <p className="text-xs text-muted-foreground">Définit le temps avant le retour automatique à l'interface de pointage.</p>
          </div>
          <Button onClick={handleUpdateAppSettings} className="gradient-orange w-full sm:w-auto">
            <Save className="mr-2 h-4 w-4" />
            Mettre à jour les messages
          </Button>
        </CardContent>
      </Card>

      {/* Animation Robot Section */}
      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center text-foreground">
            <span className="mr-2 text-2xl">🤖</span>
            Paramètres Animation Robot
          </CardTitle>
          <CardDescription>Configurez l'animation qui apparaît après chaque pointage réussi.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="robot-animation-enabled"
              checked={tempRobotAnimationEnabled}
              onCheckedChange={setTempRobotAnimationEnabled}
            />
            <Label htmlFor="robot-animation-enabled" className="text-foreground">
              Activer l'animation robot après pointage
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="robot-animation-duration" className="text-muted-foreground">
              Durée de l'animation robot (ms)
            </Label>
            <Input
              id="robot-animation-duration"
              type="number"
              value={tempRobotAnimationDuration}
              onChange={(e) => setTempRobotAnimationDuration(Number(e.target.value))}
              placeholder="5000"
              className="bg-background/70 border-muted-foreground/30 text-foreground placeholder-muted-foreground/50"
              disabled={!tempRobotAnimationEnabled}
            />
            <p className="text-xs text-muted-foreground">
              Temps d'affichage de l'animation robot (par défaut : 5000ms = 5 secondes).
            </p>
          </div>

          <Button
            onClick={() => {
              setRobotAnimationEnabled(tempRobotAnimationEnabled);
              setRobotAnimationDuration(tempRobotAnimationDuration);
              toast({
                title: "Succès",
                description: "Paramètres d'animation robot mis à jour.",
              });
            }}
            className="gradient-purple w-full sm:w-auto"
          >
            <Save className="mr-2 h-4 w-4" />
            Sauvegarder les paramètres d'animation
          </Button>
        </CardContent>
      </Card>
    </TabsContent>
  );
};

export default AdminSettingsTab;

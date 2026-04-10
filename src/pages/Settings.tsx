
import { useTranslation } from 'react-i18next';
import { useTheme } from 'next-themes';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Monitor, Moon, Sun, Globe, Info } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function Settings() {
    const { t, i18n } = useTranslation();
    const { setTheme, theme } = useTheme();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
            <Navbar />

            <main className="container mx-auto px-4 py-8 pt-24 max-w-2xl">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mb-8">
                    {t('settings.title')}
                </h1>

                <div className="space-y-6">
                    {/* About Section */}
                    <Card className="bg-white/5 backdrop-blur-lg border-white/10 text-gray-100">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Info className="w-5 h-5 text-blue-400" />
                                {t('settings.about')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-400 leading-relaxed">
                                {t('settings.aboutText')}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Appearance Section */}
                    <Card className="bg-white/5 backdrop-blur-lg border-white/10 text-gray-100">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Sun className="w-5 h-5 text-amber-400" />
                                {t('settings.appearance')}
                            </CardTitle>
                            <CardDescription className="text-gray-400">
                                Customize how BlitzPoll looks on your device
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="theme" className="text-base">{t('settings.theme.system')}</Label>
                                <Select value={theme} onValueChange={setTheme}>
                                    <SelectTrigger className="w-[180px] bg-black/20 border-white/10 text-white">
                                        <SelectValue placeholder="Select theme" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-white/10 text-white">
                                        <SelectItem value="light">
                                            <div className="flex items-center gap-2">
                                                <Sun className="w-4 h-4" /> {t('settings.theme.light')}
                                            </div>
                                        </SelectItem>
                                        <SelectItem value="dark">
                                            <div className="flex items-center gap-2">
                                                <Moon className="w-4 h-4" /> {t('settings.theme.dark')}
                                            </div>
                                        </SelectItem>
                                        <SelectItem value="system">
                                            <div className="flex items-center gap-2">
                                                <Monitor className="w-4 h-4" /> {t('settings.theme.system')}
                                            </div>
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Language Section */}
                    <Card className="bg-white/5 backdrop-blur-lg border-white/10 text-gray-100">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Globe className="w-5 h-5 text-green-400" />
                                {t('settings.language')}
                            </CardTitle>
                            <CardDescription className="text-gray-400">
                                Select your preferred language
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between">
                                <Label htmlFor="language" className="text-base">Current Language</Label>
                                <Select value={i18n.language} onValueChange={changeLanguage}>
                                    <SelectTrigger className="w-[180px] bg-black/20 border-white/10 text-white">
                                        <SelectValue placeholder="Select language" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-zinc-900 border-white/10 text-white">
                                        <SelectItem value="en">English</SelectItem>
                                        <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
                                        <SelectItem value="es">Español (Spanish)</SelectItem>
                                        <SelectItem value="fr">Français (French)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}

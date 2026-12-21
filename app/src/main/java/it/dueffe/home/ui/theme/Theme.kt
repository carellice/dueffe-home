package it.dueffe.home.ui.theme

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.ExperimentalTextApi
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp
import it.dueffe.home.R

/**
 * Token del design system Dueffe (fondo quasi nero, superfici calde, avorio e oro). Nel tema chiaro: fondo
 * avorio, inchiostro scuro e un oro più profondo, perché quello tenue sull'avorio sparisce (come in Kanso).
 */
object DF {
    /** Tema chiaro: lo decide [DueffeTheme] dalla scelta nella pagina Info o dal telefono. */
    var light by mutableStateOf(false)
    private fun pick(dark: Long, light: Long) = Color(if (this.light) light else dark)

    val Bg get() = pick(0xFF050505, 0xFFFFFCF6)
    val BgElevated get() = pick(0xFF0B0A08, 0xFFFAF6EC)
    val Surface get() = pick(0xFF11100D, 0xFFFFFFFF)
    val SurfaceHigh get() = pick(0xFF1A1711, 0xFFF8F3E8)
    val SurfaceHigher get() = pick(0xFF242016, 0xFFEFE6D3)
    val SurfaceContainer get() = pick(0xF012100C, 0xFAFFFCF6)
    val Text get() = pick(0xFFFFFAF0, 0xFF1A1508)
    val Muted get() = pick(0xFFB8AA8D, 0xFF564F43)
    val Line get() = pick(0x29FFDC80, 0x40655024)
    val LineStrong get() = pick(0x57FFD84D, 0xA3886B2F)
    val Primary get() = pick(0xFFFFD84D, 0xFF795100)
    val PrimaryStrong get() = pick(0xFFFFB800, 0xFF634200)
    val Secondary get() = pick(0xFFFFF0AD, 0xFF6B4E00)
    val Fill get() = pick(0xFFFFD84D, 0xFFFFD459)
    val FillEnd get() = pick(0xFFFFB800, 0xFFFFBE32)
    val OnPrimary = Color(0xFF161006)
    val Success get() = pick(0xFFA8F0B0, 0xFF206736)
    val Error get() = pick(0xFFFF9B85, 0xFFA32921)
    val Nav get() = pick(0xF5080705, 0xFAFFFCF6)
}

/** Curve del design system. */
object Motion {
    val Reveal = CubicBezierEasing(.22f, .78f, .16f, 1f)
    val Mark = CubicBezierEasing(.2f, .82f, .2f, 1f)
    val Letter = CubicBezierEasing(.16f, .86f, .24f, 1f)
    val Standard = CubicBezierEasing(.4f, 0f, .2f, 1f)
}

@OptIn(ExperimentalTextApi::class)
private fun bricolage(weight: Int) = Font(
    R.font.bricolage, FontWeight(weight),
    variationSettings = FontVariation.Settings(FontVariation.weight(weight)),
)

@OptIn(ExperimentalTextApi::class)
private fun inter(weight: Int) = Font(
    R.font.inter, FontWeight(weight),
    variationSettings = FontVariation.Settings(FontVariation.weight(weight)),
)

val DisplayFont = FontFamily(bricolage(400), bricolage(500), bricolage(600), bricolage(700), bricolage(800))
val BodyFont = FontFamily(inter(400), inter(500), inter(600), inter(700))

/** Il font del logo ("font-dueffe"): solo nella splash e nel nome in alto nella Home. */
val DueffeFont = FontFamily(Font(R.font.font_dueffe))

private val typography = Typography(
    displayLarge = TextStyle(fontFamily = DisplayFont, fontWeight = FontWeight.ExtraBold, fontSize = 48.sp, lineHeight = 48.sp, letterSpacing = (-0.035).em),
    displayMedium = TextStyle(fontFamily = DisplayFont, fontWeight = FontWeight.ExtraBold, fontSize = 38.sp, lineHeight = 40.sp, letterSpacing = (-0.03).em),
    displaySmall = TextStyle(fontFamily = DisplayFont, fontWeight = FontWeight.Bold, fontSize = 30.sp, lineHeight = 34.sp, letterSpacing = (-0.02).em),
    headlineMedium = TextStyle(fontFamily = DisplayFont, fontWeight = FontWeight.Bold, fontSize = 26.sp, lineHeight = 30.sp, letterSpacing = (-0.02).em),
    headlineSmall = TextStyle(fontFamily = DisplayFont, fontWeight = FontWeight.Bold, fontSize = 22.sp, lineHeight = 26.sp, letterSpacing = (-0.01).em),
    titleLarge = TextStyle(fontFamily = DisplayFont, fontWeight = FontWeight.SemiBold, fontSize = 20.sp, lineHeight = 24.sp),
    titleMedium = TextStyle(fontFamily = DisplayFont, fontWeight = FontWeight.SemiBold, fontSize = 16.sp, lineHeight = 20.sp),
    titleSmall = TextStyle(fontFamily = BodyFont, fontWeight = FontWeight.SemiBold, fontSize = 14.sp, lineHeight = 18.sp),
    bodyLarge = TextStyle(fontFamily = BodyFont, fontWeight = FontWeight.Normal, fontSize = 16.sp, lineHeight = 24.sp),
    bodyMedium = TextStyle(fontFamily = BodyFont, fontWeight = FontWeight.Normal, fontSize = 14.sp, lineHeight = 20.sp),
    bodySmall = TextStyle(fontFamily = BodyFont, fontWeight = FontWeight.Normal, fontSize = 12.sp, lineHeight = 16.sp),
    labelLarge = TextStyle(fontFamily = BodyFont, fontWeight = FontWeight.SemiBold, fontSize = 14.sp, lineHeight = 18.sp),
    labelMedium = TextStyle(fontFamily = BodyFont, fontWeight = FontWeight.SemiBold, fontSize = 12.sp, lineHeight = 16.sp),
    labelSmall = TextStyle(fontFamily = BodyFont, fontWeight = FontWeight.Medium, fontSize = 11.sp, lineHeight = 14.sp, letterSpacing = 0.04.em),
)

private fun colors() = (if (DF.light) lightColorScheme() else darkColorScheme()).copy(
    primary = DF.Primary,
    onPrimary = if (DF.light) Color.White else DF.OnPrimary,
    primaryContainer = DF.SurfaceHigher,
    onPrimaryContainer = DF.Secondary,
    secondary = DF.Secondary,
    onSecondary = if (DF.light) Color.White else DF.OnPrimary,
    background = DF.Bg,
    onBackground = DF.Text,
    surface = DF.Surface,
    onSurface = DF.Text,
    surfaceVariant = DF.SurfaceHigh,
    onSurfaceVariant = DF.Muted,
    surfaceContainer = DF.Surface,
    surfaceContainerHigh = DF.SurfaceHigh,
    surfaceContainerHighest = DF.SurfaceHigher,
    outline = DF.LineStrong,
    outlineVariant = DF.Line,
    error = DF.Error,
)

/** [dark]: il tema scuro, scelto nella pagina Info o, in automatico, dal telefono. */
@Composable
fun DueffeTheme(dark: Boolean, content: @Composable () -> Unit) {
    DF.light = !dark
    MaterialTheme(colorScheme = colors(), typography = typography, content = content)
}

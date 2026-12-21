package it.dueffe.home.ui

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForward
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.NewReleases
import androidx.compose.material.icons.rounded.SystemUpdate
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.pulltorefresh.PullToRefreshBox
import androidx.compose.material3.pulltorefresh.PullToRefreshState
import androidx.compose.material3.pulltorefresh.rememberPullToRefreshState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.util.lerp
import it.dueffe.home.AppViewModel
import it.dueffe.home.UpdateState
import it.dueffe.home.data.Catalog
import it.dueffe.home.data.Project
import it.dueffe.home.ui.theme.DF
import it.dueffe.home.ui.theme.DueffeFont


import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.rounded.Search
import androidx.compose.foundation.lazy.items
import androidx.compose.ui.text.style.TextAlign

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HomeScreen(
    catalog: Catalog, vm: AppViewModel, listState: LazyListState, scopes: SharedScopes?,
    bottomPadding: androidx.compose.ui.unit.Dp, onOpen: (Opened) -> Unit,
    onCategory: (String?) -> Unit, onInfo: () -> Unit,
) {
    val pull = rememberPullToRefreshState()
    val family = catalog.inCategory("ecosistema-d").sortedBy { it.name }
    val others = catalog.categories.filterNot { it.id == "ecosistema-d" }
    val updates = catalog.projects.filter { it.category != "ecosistema-d" && it.release != null }
        .sortedByDescending { it.release?.date }.take(4)
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val columns = when { maxWidth >= 570.dp -> 6; maxWidth >= 365.dp -> 4; else -> 3 }
        val categories = if (maxWidth >= 570.dp) 3 else 2
        PullToRefreshBox(isRefreshing = vm.refreshing, onRefresh = { vm.refresh() }, state = pull,
            indicator = { FfRefreshIndicator(pull, vm.refreshing, Modifier.align(Alignment.TopCenter)) }) {
            LazyColumn(state = listState, modifier = Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = bottomPadding)) {
                item(key = "header") {
                    Row(Modifier.fillMaxWidth().statusBarsPadding().padding(20.dp, 14.dp),
                        verticalAlignment = Alignment.CenterVertically) {
                        Text("Dueffe Home", fontFamily = DueffeFont, fontSize = 22.sp, color = DF.Text, modifier = Modifier.weight(1f))
                        Box(Modifier.size(44.dp).clip(CircleShape).pressScale { onCategory(null) }, contentAlignment = Alignment.Center) {
                            Icon(Icons.Rounded.Search, "Cerca nel catalogo", tint = DF.Text)
                        }
                        Box(Modifier.size(44.dp).clip(CircleShape).pressScale(onClick = onInfo), contentAlignment = Alignment.Center) {
                            Icon(Icons.Rounded.Info, "Informazioni e tema", tint = DF.Text)
                            if (vm.update is UpdateState.Available) Box(Modifier.align(Alignment.TopEnd).padding(5.dp)
                                .size(9.dp).clip(CircleShape).background(DF.Error))
                        }
                    }
                }
            item(key = "update") {
                val s = vm.update
                AnimatedVisibility(
                    visible = s is UpdateState.Available && !vm.updateBannerDismissed,
                    enter = expandVertically(spring(dampingRatio = 0.8f, stiffness = 300f)) + fadeIn(),
                    exit = shrinkVertically() + fadeOut(),
                ) {
                    val version = (s as? UpdateState.Available)?.info?.version.orEmpty()
                    UpdateBanner(version, onOpen = onInfo, onDismiss = { vm.updateBannerDismissed = true })
                }
            }


                item(key = "family-title") {
                    SectionHeader("Ecosistema D", "${family.size} app", action = "Vedi tutte", onAction = { onCategory("ecosistema-d") })
                    VerticalGap(16.dp)
                }
                val latest = family.maxByOrNull { it.release?.date.orEmpty() }
                if (latest != null) {
                    item(key = "featured-" + latest.id) {
                        CardSurface(Modifier.fillMaxWidth().padding(horizontal = 18.dp)
                            .pressScale { onOpen(Opened(latest, "family")) }, RoundedCornerShape(22.dp), PaddingValues(14.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                ProjectIcon(latest, 64.dp, Modifier.sharedIcon(scopes, "family", latest.id))
                                Spacer(Modifier.width(14.dp))
                                Column(Modifier.weight(1f)) {
                                    Text("In evidenza  ·  " + latest.release?.tag.orEmpty(), style = MaterialTheme.typography.labelMedium, color = DF.Primary)
                                    Text(latest.name, style = MaterialTheme.typography.titleMedium, color = DF.Text)
                                    Text(latest.description, style = MaterialTheme.typography.bodySmall, color = DF.Muted,
                                        maxLines = 2, overflow = TextOverflow.Ellipsis)
                                }
                                Icon(Icons.AutoMirrored.Rounded.ArrowForward, null, tint = DF.Primary)
                            }
                        }
                        VerticalGap(18.dp)
                    }
                }
                items(family.filter { it != latest }.chunked(columns), key = { "family-" + it.first().id }) { group ->
                    Row(Modifier.fillMaxWidth().padding(horizontal = 10.dp).padding(bottom = 16.dp)) {
                        group.forEach { p ->
                            Column(Modifier.weight(1f).pressScale { onOpen(Opened(p, "family")) }.padding(horizontal = 2.dp),
                                horizontalAlignment = Alignment.CenterHorizontally) {
                                ProjectIcon(p, if (columns > 4) 76.dp else 62.dp, Modifier.sharedIcon(scopes, "family", p.id))
                                VerticalGap(7.dp)
                                Text(p.name, style = MaterialTheme.typography.labelMedium, color = DF.Text,
                                    textAlign = TextAlign.Center, maxLines = 2, overflow = TextOverflow.Ellipsis)
                            }
                        }
                        repeat(columns - group.size) { Spacer(Modifier.weight(1f)) }
                    }
                }
                item(key = "other-title") {
                    VerticalGap(12.dp)
                    SectionHeader("Altri progetti", null)
                    VerticalGap(12.dp)
                }
                items(others.chunked(categories)) { group ->
                    Row(Modifier.fillMaxWidth().padding(horizontal = 18.dp).padding(bottom = 10.dp),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        group.forEach { cat ->
                            CardSurface(Modifier.weight(1f).pressScale { onCategory(cat.id) }, RoundedCornerShape(18.dp), PaddingValues(14.dp)) {
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Icon(categoryIcon(cat.id), null, Modifier.size(21.dp), tint = DF.Primary)
                                    Spacer(Modifier.width(10.dp))
                                    Text(cat.title, style = MaterialTheme.typography.titleSmall, color = DF.Text)
                                }
                            }
                        }
                        repeat(categories - group.size) { Spacer(Modifier.weight(1f)) }
                    }
                }
                if (updates.isNotEmpty()) item {
                    VerticalGap(18.dp)
                    SectionHeader("Ultime uscite", "Dalle altre categorie")
                    VerticalGap(10.dp)
                }
                items(updates) { p -> RecentRow(p, scopes, Modifier) { onOpen(Opened(p, "recent")) } }
                item { Footer(catalog) }
            }
        }
    }
}

@Composable
private fun UpdateBanner(version: String, onOpen: () -> Unit, onDismiss: () -> Unit) {
    val shine = rememberInfiniteTransition(label = "shine")
    val x by shine.animateFloat(-0.5f, 1.5f, infiniteRepeatable(tween(2400, easing = LinearEasing)), label = "x")
    Row(
        Modifier
            .padding(horizontal = 20.dp)
            .padding(bottom = 26.dp)
            .fillMaxWidth()
            .clip(RoundedCornerShape(22.dp))
            .background(Brush.linearGradient(listOf(DF.Fill, DF.FillEnd)))
            .drawWithContent {
                drawContent()
                drawRect(
                    Brush.linearGradient(
                        listOf(Color.Transparent, Color.White.copy(alpha = 0.35f), Color.Transparent),
                        start = Offset(size.width * x - 120f, 0f), end = Offset(size.width * x + 120f, size.height),
                    ),
                )
            }
            .pressScale(0.97f, onOpen)
            .padding(16.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(Icons.Rounded.SystemUpdate, null, tint = DF.OnPrimary, modifier = Modifier.size(28.dp))
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text("Nuova versione $version", style = MaterialTheme.typography.titleMedium, color = DF.OnPrimary)
            Text("Tocca per aggiornare Dueffe Home", style = MaterialTheme.typography.bodySmall, color = DF.OnPrimary.copy(alpha = 0.8f))
        }
        Icon(Icons.Rounded.Close, "Chiudi", tint = DF.OnPrimary, modifier = Modifier.size(36.dp).clip(CircleShape).pressScale(0.85f, onDismiss).padding(8.dp))
    }
}

@Composable
private fun RecentRow(p: Project, scopes: SharedScopes?, modifier: Modifier, onClick: () -> Unit) {
    Row(
        modifier.fillMaxWidth().pressScale(0.97f, onClick).padding(horizontal = 20.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        ProjectIcon(p, 54.dp, Modifier.sharedIcon(scopes, "recent", p.id))
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            Text(p.name, style = MaterialTheme.typography.titleMedium, color = DF.Text, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text(p.description, style = MaterialTheme.typography.bodySmall, color = DF.Muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Spacer(Modifier.width(10.dp))
        Column(horizontalAlignment = Alignment.End) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Rounded.NewReleases, null, tint = DF.Primary, modifier = Modifier.size(14.dp))
                Spacer(Modifier.width(4.dp))
                Text(p.release?.tag.orEmpty(), style = MaterialTheme.typography.labelMedium, color = DF.Primary)
            }
            Text(relativeDate(p.release?.date), style = MaterialTheme.typography.labelSmall, color = DF.Muted)
        }
    }
}

@Composable
fun AppTile(p: Project, origin: String, scopes: SharedScopes?, modifier: Modifier = Modifier, onClick: () -> Unit) {
    Column(modifier.width(104.dp).pressScale(0.92f, onClick)) {
        Box {
            // Riflesso dell'icona sotto la tessera.
            val accent = rememberAccent(p.icon)
            Box(
                Modifier.matchParentSize().offset(y = 10.dp).graphicsLayer { scaleX = 0.8f; scaleY = 0.8f; alpha = 0.55f }
                    .background(Brush.radialGradient(listOf(accent.copy(alpha = 0.6f), Color.Transparent))),
            )
            ProjectIcon(p, 104.dp, Modifier.sharedIcon(scopes, origin, p.id))
        }
        VerticalGap(10.dp)
        Text(p.name, style = MaterialTheme.typography.titleSmall, color = DF.Text, maxLines = 1, overflow = TextOverflow.Ellipsis)
        Row(verticalAlignment = Alignment.CenterVertically) {
            PlatformRow(p.platforms, size = 12.dp, modifier = Modifier.weight(1f, fill = false))
            p.release?.let {
                Spacer(Modifier.width(6.dp))
                Text(it.tag, style = MaterialTheme.typography.labelSmall, color = DF.Muted, maxLines = 1)
            }
        }
    }
}

@Composable
private fun Footer(catalog: Catalog) {
    Column(Modifier.fillMaxWidth().padding(top = 40.dp, bottom = 20.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        val b = breathing()
        FfMark(Modifier.height(34.dp).graphicsLayer { alpha = 0.5f + 0.5f * b; rotationZ = -4f + 8f * b })
        VerticalGap(8.dp)
        Text("Fatto con cura da ${catalog.owner.name}", style = MaterialTheme.typography.bodySmall, color = DF.Muted)
        Text("Catalogo aggiornato ${relativeDate(catalog.generatedAt)}", style = MaterialTheme.typography.labelSmall, color = DF.Muted.copy(alpha = if (DF.light) 1f else 0.6f))
    }
}

/** Indicatore del trascinamento per aggiornare: il monogramma ruota con il gesto. */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun FfRefreshIndicator(state: PullToRefreshState, refreshing: Boolean, modifier: Modifier) {
    val spin = rememberInfiniteTransition(label = "spin")
    val r by spin.animateFloat(0f, 360f, infiniteRepeatable(tween(900, easing = LinearEasing)), label = "r")
    val f = if (refreshing) 1f else state.distanceFraction.coerceIn(0f, 1.4f)
    if (f <= 0f) return
    Box(
        modifier
            .statusBarsPadding()
            .graphicsLayer {
                translationY = lerp(-40.dp.toPx(), 24.dp.toPx(), f.coerceAtMost(1f))
                alpha = f.coerceAtMost(1f)
                val s = 0.6f + 0.4f * f.coerceAtMost(1f)
                scaleX = s; scaleY = s
            }
            .size(48.dp)
            .clip(CircleShape)
            .background(DF.SurfaceHigher)
            .border(1.dp, DF.LineStrong, CircleShape),
        contentAlignment = Alignment.Center,
    ) {
        FfMark(Modifier.size(24.dp).graphicsLayer { rotationZ = if (refreshing) r else f * 300f })
    }
}

fun categoryLabel(id: String): String = when (id) {
    "ecosistema-d" -> "Ecosistema D"
    "android" -> "App Android"
    "giochi" -> "Gioco"
    "desktop" -> "Windows e Mac"
    "web" -> "Web app"
    "sviluppo" -> "AI e sviluppo"
    else -> id
}

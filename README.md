# Home Cards

Apple Home-style cards for a Home Assistant overview dashboard: a greeting header, at-a-glance status chips, alerts, quick actions and room tiles that open a room sheet. One responsive layout for phones, tablets and desktops, in light and dark mode.

| Card | What it shows |
| --- | --- |
| `custom:home-header` | Greeting, date, who's home, weather with an hourly strip, upcoming calendar events, to-do list counts |
| `custom:home-summary` | Climate range, lights on, open doors and windows, media, optional power. Each chip opens a sheet for the whole home |
| `custom:home-alerts` | Water leaks, running appliances with progress and finish time, flags you can dismiss. Low batteries and offline sensors shrink to small pills |
| `custom:home-actions` | Scene and script buttons, with an optional "tap again to run" confirmation |
| `custom:home-rooms` | Room tiles grouped by floor: temperature, humidity, what's on. The bulb toggles the room's lights, the tile opens the room sheet |
| `custom:home-floorplan` | Your floor plan with each room coloured by temperature or humidity, lights, running AC and open windows on top, and a slider that replays the last 24 hours. Tap a room to open it |
| `custom:home-remote` | Apple TV Remote-style pad for an Android TV `remote` entity |
| `custom:home-stories` | Bedtime stories from a Music Assistant album: search or browse covers, tap stories in the order the children want, Play. They play in that order and the speaker stops after the last one; the up-next list can be reordered or trimmed while they play |
| `custom:home-music` | Whole-house music with Music Assistant: rooms by floor, tap to add a room to the music or take it out, **Only here** moves the music to one room, **Whole floor** adds a floor, pinned playlists start on the rooms you picked |
| `custom:home-dishwasher` | A Home Connect dishwasher: a ring with the programme, countdown or progress, your few programmes, and Start now or at 00:00. An open door or Remote Start being off disables starting and says why |

The Climate sheet compares every room's last 24 hours on one shared scale (temperature or humidity, with a comfort band; drag across to look back), and each air conditioner shows the room's temperature, its target and when it ran. Room sheets get temperature and humidity tiles with a 24-hour trend. With a `plan`, the Climate sheet opens with the floor plan.

The room sheet is a bottom sheet on phones (drag down to close) and a side panel on wide screens. It has scene chips, light tiles (tap to toggle, drag sideways to set brightness, long-press for details), air conditioners, media players with volume, doors and windows, sensor groups, and any other Home Assistant cards you want to embed.

## Install

HACS → ⋮ → Custom repositories → `https://github.com/asibin/ha-home-cards`, type **Dashboard**. Install **Home Cards** and reload the browser.

## Configure

The cards share one dashboard-level `home_cards:` block (next to `views:` in the raw configuration editor), so every card sees the same rooms. Any card can override a key in its own config.

```yaml
home_cards:
  weather: weather.forecast_home
  people: [person.alex, person.sam]
  calendars: [calendar.family]
  todos: [todo.shopping_list]
  power: sensor.home_power            # optional summary chip
  floors:                              # optional order and names; defaults to the floor registry
    - { id: ground_floor, name: Downstairs }
    - { id: first_floor, name: Upstairs }
  names:                               # optional display names, used everywhere
    light.living_room_hue_play_left: Hue Play Left
  actions:
    - name: Good night
      icon: mdi:weather-night
      confirm: true
      tap: { action: perform-action, perform_action: script.turn_on, target: { entity_id: script.good_night } }
  alerts:
    - { type: any_on, name: Water leak, icon: mdi:water-alert, entities: [binary_sensor.leak_kitchen] }
    - type: state
      entity: sensor.dishwasher_operation_state
      state: [run, pause]
      name: Dishwasher running
      progress: sensor.dishwasher_program_progress   # 0-100
      end: sensor.dishwasher_finish_time             # timestamp; or `remaining:` in minutes
    - type: state
      entity: input_boolean.laundry_waiting
      name: Laundry is done
      severity: warning                              # critical | warning | active | info
      dismiss: { action: perform-action, perform_action: input_boolean.turn_off, target: { entity_id: input_boolean.laundry_waiting } }
    - { type: battery, threshold: 15 }
    - { type: offline, entities: [binary_sensor.window_kitchen, sensor.bedroom_temperature] }
  rooms:
    - area: living_room                # name, icon and floor come from the area registry
      temperature: [sensor.lr_temp, sensor.backup_temp]   # first available wins
      humidity: sensor.lr_humidity
      lights: [light.lr_lamp, light.lr_ceiling]
      light_group: light.living_room   # what the tile's bulb toggles (default: lights)
      scenes: [scene.lr_relax]
      climate: [climate.lr_ac]
      media:
        - media_player.lr_tv
        - media_player.lr_sonos
        - entity: media_player.lr_player   # this card replaces the tile while it plays or is paused
          card: { type: media-control, entity: media_player.lr_player }
      openings: [binary_sensor.lr_door]
      sensors: [binary_sensor.lr_motion]
      groups:
        - { title: Power, entities: [sensor.tv_power] }
      extras:                          # any Home Assistant cards
        - title: Remote
          cards:
            - { type: custom:home-remote, entity: remote.lr_shield }

  plan:                              # optional: draw your floors, in centimetres
    wall: 22                         # default wall thickness
    floors:
      - name: Downstairs
        outline: [[-30, -30], [560, -30], [560, 830], [-30, 830]]   # outside face of the walls
        rooms:
          - area: living_room
            points: [[0, 0], [530, 0], [530, 410], [0, 410]]
          - area: kitchen
            material: tile               # wood (default), tile or none
            points: [[0, 430], [320, 430], [320, 800], [0, 800]]
            label: [160, 530]            # optional, defaults to the middle of the room
          - area: hallway
            climate: living_room         # optional: no sensor here, colour it by the living room's
            points: [[340, 430], [530, 430], [530, 800], [340, 800]]
        outdoor:                         # terraces and loggias, drawn as decking
          - points: [[-100, 40], [-30, 40], [-30, 380], [-100, 380]]
        doors:                           # hinge, leaf tip when open, leaf tip when shut
          - { hinge: [0, 120], open: [75, 120], closed: [0, 195], wall: 30, entity: binary_sensor.lr_door }
        windows:                         # along the middle of the wall
          - { line: [-15, 250, -15, 380], wall: 30, entity: binary_sensor.lr_window }
        passages: [[320, 600, 340, 700]] # openings without a door
        stairs:
          - { rect: [440, 450, 520, 780], up: s }       # add above: true for a flight overhead
          # A turning flight: tread edges fan from the inside corner, the walking line follows the turn.
          # - { rect: [...], winders: { pivot: [x, y], to: [[x, y], ...] }, walk: [[x, y], ...] }

views:
  - title: Home
    type: sections
    max_columns: 4
    sections:
      - type: grid
        column_span: 4
        cards:
          - type: custom:home-header
          - type: custom:home-summary
          - type: custom:home-alerts
          - type: custom:home-actions
          - type: custom:home-floorplan   # max_height: 520 (px)
            visibility: [{ condition: screen, media_query: "(min-width: 768px)" }]
          - type: custom:home-rooms
```

Walls are the outline minus the rooms, so their thickness comes from your drawing. Doors and windows with an `entity` turn orange while open. Rooms are filled on a diverging scale: neutral inside the comfort band (20–24°, 40–60%), then three steps each side (1.5° or 5% wide), blue for cold or humid and orange for hot or dry. Rooms without a sensor are dotted.

### Story time

```yaml
type: custom:home-stories
entity: media_player.kids_room        # a Music Assistant player
todo: todo.story_time                 # a Local To-do list: tonight's stories, in order
album: library://album/123           # the Music Assistant album to pick from
volume: 0.2                           # bedtime volume, passed to the play script
image_rewrite:                        # optional: serve artwork over https
  "http://192.168.1.10:8095": https://music.example.com
covers:                               # optional: a cover per track, when the album's own artwork gets in the way
  library://track/456: http://192.168.1.10:8095/imageproxy/0123abcd?size=0
play_script: script.story_time_play   # optional, these are the defaults
sync_script: script.story_time_sync
title: Story time                     # optional
full_page: true                       # optional: on a page of its own, the tray's background reaches the bottom of the screen
```

Tapping a story adds it to the to-do list (title, with the track's URI as the description); tapping it again takes it off. A drag handle reorders the list. The list syncs between phones, so either parent can pick. List or cover view is a toggle, remembered per device. Search ignores accents (`snez` finds *Snežana*) and matches story numbers. While you type, tapping a story adds it and keeps the keyboard up with the search text selected, so you can type the next name straight away. The keyboard's Search key adds the story when only one matches (and empties the search), or closes the keyboard to show all the matches.

Playing is done by two scripts and an automation, so it works the same from a button, an NFC tag or a voice assistant:

- **`script.story_time_play`** reads the list's descriptions with `todo.get_items`, turns shuffle and repeat off, sets `volume`, and calls `music_assistant.play_media` with `enqueue: replace`. Turn off Music Assistant's "Don't stop the music" for that player, or it keeps playing after the last story.
- **`script.story_time_sync`** runs when the list changes during playback and replaces everything after the current story (`enqueue: replace_next`).
- **An automation** on the player's `media_content_id` removes each story from the list when it starts, so the list is always what is still to come.

Music Assistant's image proxy serves 80, 160, 256, 512 and 1024 px; the card asks for those sizes.

If every story shows the same picture, the album has artwork of its own: Music Assistant prefers it to a track's artwork, and copies one from a track when the album has none. List the right ones under `covers`. The address is `<Music Assistant>/imageproxy/<proxy_id>?size=0`, with the `proxy_id` from the track's `metadata.images` in Music Assistant's API. `image_rewrite` applies to these too.

### Music

```yaml
type: custom:home-music
speakers:                        # default: every Music Assistant player
  - entity: media_player.bathroom
    links: [sonos, airplay]
  - entity: media_player.bedroom
    links: [sonos]               # an older speaker that only groups over Sonos
  - entity: media_player.kids_room
    links: [sonos]
    whole_floor: false           # "Whole floor" leaves it out
  - entity: media_player.living_room
    links: [airplay]
playlists:                       # pinned; "All playlists" lists the rest
  - library://playlist/12
  - uri: library://playlist/34
    name: Morning
  - uri: radiobrowser://radio/0000-1111   # a radio station works too (no shuffle)
    name: Local radio
shuffle: true                    # default
default_room: media_player.bathroom
floors:                          # optional: order and names (else the dashboard's, else by level)
  - { id: top_floor, name: Upstairs }
  - { id: bottom_floor, name: Downstairs }
image_rewrite: { "http://192.168.1.10:8095": "https://music.example" }
```

- **Something playing:** a room tile shows ✓ when it plays the music and + when it doesn't. Tap to add it (`media_player.join`) or take it out (`media_player.unjoin`; Music Assistant keeps the music going on the other rooms, the last one pauses). Each playing room has its own volume slider. **Only here** takes the others out and moves the queue to that room (`music_assistant.transfer_queue`), at the same song and position. A playlist replaces what's playing, in the same rooms.
- **Nothing playing:** tap rooms to pick them (the picks are remembered on the device), then a playlist: the rooms are grouped under the first one picked, shuffle is set, and the playlist plays.
- **Groups that can't form:** speakers only group when the whole group shares one of their `links`. A room that can't join is dimmed with the reason ("Can't join Bedroom"); Only here still works for it. Speakers without `links` group with any.
- With more than one group playing, chips at the top switch between them.

### Dishwasher

```yaml
type: custom:home-dishwasher
prefix: dishwasher              # entity ids are sensor.<prefix>_door, select.<prefix>_selected_program, ...
programs:                       # optional, default: every programme the dishwasher offers
  - dishcare_dishwasher_program_eco_50
  - program: dishcare_dishwasher_program_quick_45
    name: Quick                 # optional, derived from the key
    detail: 45°
entities:                       # optional, for ids that don't follow the prefix
  stop: button.dishwasher_stop_program
```

It starts with `home_connect.set_program_and_options` on the dishwasher's device. 00:00 sets the start delay to the next local midnight. Stop and Cancel ask for a second tap.

Embedded cards in `extras` are built without Home Assistant's `visibility` wrapper; use a `conditional` card to show one only sometimes.

## Develop

```sh
npm ci
npm run watch      # rebuilds dist/ha-home-cards.js
npm test           # unit tests for the state logic
npm run typecheck
```

`dist/` is committed because HACS installs from it; CI checks it matches the source.

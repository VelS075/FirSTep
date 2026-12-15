<?php

    class Karakter {
        public string $nama;
        public int $lvl;
        public array $xp = [
            "current" => 0,
            "max" => 100
        ];
        public int $hp;
        public int $atk;
        public int $def;
        public int $spd;

        public function __construct(
            string $nama="Unnamed", 
            int $lvl=1, 
            int $hp=100, 
            int $atk=5, 
            int $def=10, 
            int $spd=2) {
                $this->nama = $nama;
                $this->lvl = $lvl;
                $this->hp = $hp;
                $this->atk = $atk;
                $this->def = $def;
                $this->spd = $spd;
            }
        
        public function getInfo() {
            echo(
                "==== PLAYER STATUS ====" . "<br>" .
                "Nama : " . $this->nama . "<br>" .
                "Level : " . $this->lvl . "<br>" .
                "Xp : ( " . $this->xp["current"] . " / " . $this->xp["max"] . " )<br>" .
                "Attack : " . $this->atk . "<br>" .
                "Defense : " . $this->def . "<br>" .
                "Speed : " . $this->spd . "<br>" .
                "======================="
            );
        }
    }